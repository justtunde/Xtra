import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { setCursorLabel } from '../../lib/cursorBus';
import { clamp01, lerp } from '../../lib/webgl';
import { plateFragment, plateVertex, shadowFragment } from './shaders';
import {
  BONE,
  HeroPlate,
  PlateLayout,
  SharedUniforms,
} from './types';

interface PlateMeshProps {
  plate: HeroPlate;
  index: number;
  layout: PlateLayout;
  shared: SharedUniforms;
  /** 0..1 master intro value owned by the experience */
  introRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  interactive: boolean;
  /** how far (world units) plates slide sideways as the camera passes them */
  parting: number;
  onOpen: (slug: string) => void;
}

const FOG_NEAR = 9;
const FOG_FAR = 31;

export const PlateMesh: React.FC<PlateMeshProps> = ({
  plate,
  index,
  layout,
  shared,
  introRef,
  pointerRef,
  interactive,
  parting,
  onOpen,
}) => {
  const texture = useTexture(plate.imageUrl) as THREE.Texture;
  const gl = useThree((s) => s.gl);
  const group = useRef<THREE.Group>(null);
  const hoverTarget = useRef(0);
  const hoverValue = useRef(0);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
  }, [texture, gl]);

  const { width, height } = useMemo(() => {
    const img = texture.image as { width: number; height: number } | undefined;
    const ratio = img && img.height ? img.width / img.height : 0.75;
    const h = Math.sqrt(layout.area / ratio);
    return { width: h * ratio, height: h };
  }, [texture, layout.area]);

  const { plateMat, shadowMat } = useMemo(() => {
    const fog = new THREE.Color(BONE);
    const own = {
      uHover: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uIntro: { value: 0 },
      uSeed: { value: index * 1.73 },
    };
    const common = {
      ...own,
      uTime: shared.uTime,
      uVel: shared.uVel,
      uFog: { value: fog },
      uFogNear: { value: FOG_NEAR },
      uFogFar: { value: FOG_FAR },
    };
    const plateMat = new THREE.ShaderMaterial({
      vertexShader: plateVertex,
      fragmentShader: plateFragment,
      uniforms: { ...common, uMap: { value: texture } },
      side: THREE.DoubleSide,
    });
    const shadowMat = new THREE.ShaderMaterial({
      vertexShader: plateVertex,
      fragmentShader: shadowFragment,
      uniforms: { ...common },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    return { plateMat, shadowMat };
  }, [texture, shared, index]);

  useEffect(
    () => () => {
      plateMat.dispose();
      shadowMat.dispose();
    },
    [plateMat, shadowMat]
  );

  useEffect(
    () => () => {
      document.body.style.cursor = '';
      setCursorLabel(null);
    },
    []
  );

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    // staggered assemble: later plates arrive a beat after the earlier ones
    const intro = clamp01(introRef.current * 1.5 - index * 0.07);
    plateMat.uniforms.uIntro.value = intro;
    shadowMat.uniforms.uIntro.value = intro;

    // hover easing
    hoverValue.current = lerp(
      hoverValue.current,
      hoverTarget.current,
      1 - Math.exp(-dt * 9)
    );
    plateMat.uniforms.uHover.value = hoverValue.current;
    shadowMat.uniforms.uHover.value = hoverValue.current;

    // float + tilt toward the pointer
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const floatY = Math.sin(t * 0.6 + index * 1.3) * 0.09;
    // on narrow screens plates part to the sides as the camera reaches them,
    // otherwise a near-centre plate would blanket the next one
    let partX = 0;
    if (parting > 0 && layout.x !== 0) {
      const d = state.camera.position.z - layout.z;
      const k = 1 - Math.min(1, Math.max(0, (d - 2.6) / 3.4));
      partX = Math.sign(layout.x) * parting * (k * k * (3 - 2 * k));
    }
    g.position.set(layout.x + partX, layout.y + floatY, layout.z);
    g.rotation.set(
      -py * 0.05 + Math.sin(t * 0.4 + index) * 0.01,
      layout.rotY + px * 0.1 + (1 - intro) * (index % 2 === 0 ? 0.9 : -0.9),
      layout.rotZ + Math.sin(t * 0.5 + index * 2.0) * 0.012 + (1 - intro) * 0.25
    );
    const s = layout.scale * (0.82 + 0.18 * intro) * (1 + hoverValue.current * 0.025);
    g.scale.setScalar(s);
  });

  return (
    <group ref={group}>
      <mesh
        material={shadowMat}
        position={[0.16, -0.2, -0.04]}
        scale={[1.03, 1.03, 1]}
        renderOrder={-1}
      >
        <planeGeometry args={[width, height, 24, 32]} />
      </mesh>
      <mesh
        material={plateMat}
        onPointerOver={
          interactive
            ? (e) => {
                e.stopPropagation();
                hoverTarget.current = 1;
                document.body.style.cursor = 'pointer';
                setCursorLabel('View');
              }
            : undefined
        }
        onPointerMove={
          interactive
            ? (e) => {
                e.stopPropagation();
                if (e.uv) plateMat.uniforms.uMouse.value.copy(e.uv);
              }
            : undefined
        }
        onPointerOut={
          interactive
            ? () => {
                hoverTarget.current = 0;
                document.body.style.cursor = '';
                setCursorLabel(null);
              }
            : undefined
        }
        onClick={
          interactive
            ? (e) => {
                e.stopPropagation();
                onOpen(plate.slug);
              }
            : undefined
        }
      >
        <planeGeometry args={[width, height, 28, 36]} />
      </mesh>
    </group>
  );
};
