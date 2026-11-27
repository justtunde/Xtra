import React, { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { clamp01 } from '../../lib/webgl';
import { ribbonFragment, ribbonVertex } from './shaders';
import { BONE, SharedUniforms } from './types';

interface SilkRibbonProps {
  zFrom: number;
  zTo: number;
  narrow: boolean;
  shared: SharedUniforms;
  introRef: React.MutableRefObject<number>;
}

/**
 * A long twisting ribbon of terracotta silk that weaves around the camera's
 * flight path (never through it) — the "drape" that ties the 3D scene to her
 * fashion illustration.
 */
function buildRibbonGeometry(
  zFrom: number,
  zTo: number,
  narrow: boolean
): THREE.BufferGeometry {
  const along = 640;
  const across = 8;
  const K = 30;
  const ampX = narrow ? 2.1 : 3.3;
  const ampY = narrow ? 1.9 : 2.0;
  const widthScale = narrow ? 0.72 : 1;

  const pts: THREE.Vector3[] = [];
  for (let k = 0; k <= K; k++) {
    const t = k / K;
    const z = zFrom + (zTo - zFrom) * t;
    const phi = Math.abs(zFrom - z) * 0.31 + 0.7;
    pts.push(new THREE.Vector3(Math.sin(phi) * ampX, Math.cos(phi) * ampY, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);

  const positions: number[] = [];
  const aAlong: number[] = [];
  const aAcross: number[] = [];
  const indices: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const P = new THREE.Vector3();
  const T = new THREE.Vector3();
  const side0 = new THREE.Vector3();
  const B = new THREE.Vector3();
  const side = new THREE.Vector3();

  for (let i = 0; i <= along; i++) {
    const u = i / along;
    curve.getPointAt(u, P);
    curve.getTangentAt(u, T);
    side0.crossVectors(T, up).normalize();
    B.crossVectors(T, side0).normalize();
    const ang = u * Math.PI * 7 + Math.sin(u * 9) * 1.2;
    side
      .copy(side0)
      .multiplyScalar(Math.cos(ang))
      .addScaledVector(B, Math.sin(ang));
    const w = (0.9 + 0.5 * Math.sin(u * Math.PI * 9 + 1.0)) * widthScale;
    for (let j = 0; j <= across; j++) {
      const v = j / across;
      positions.push(
        P.x + side.x * (v - 0.5) * w,
        P.y + side.y * (v - 0.5) * w,
        P.z + side.z * (v - 0.5) * w
      );
      aAlong.push(u);
      aAcross.push(v);
    }
  }
  for (let i = 0; i < along; i++) {
    for (let j = 0; j < across; j++) {
      const a = i * (across + 1) + j;
      const b = a + 1;
      const c = a + (across + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('aAlong', new THREE.Float32BufferAttribute(aAlong, 1));
  geo.setAttribute('aAcross', new THREE.Float32BufferAttribute(aAcross, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export const SilkRibbon: React.FC<SilkRibbonProps> = ({
  zFrom,
  zTo,
  narrow,
  shared,
  introRef,
}) => {
  const geometry = useMemo(
    () => buildRibbonGeometry(zFrom, zTo, narrow),
    [zFrom, zTo, narrow]
  );

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ribbonVertex,
        fragmentShader: ribbonFragment,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: shared.uTime,
          uVel: shared.uVel,
          uIntro: { value: 0 },
          uFog: { value: new THREE.Color(BONE) },
          uFogNear: { value: 10 },
          uFogFar: { value: 34 },
        },
      }),
    [shared]
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  useFrame(() => {
    material.uniforms.uIntro.value = clamp01(introRef.current * 1.25 - 0.1);
  });

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
};
