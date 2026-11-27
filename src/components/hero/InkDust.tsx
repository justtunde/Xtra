import React, { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { clamp01 } from '../../lib/webgl';
import { dustFragment, dustVertex } from './shaders';
import { CLAY, INK, SharedUniforms } from './types';

interface InkDustProps {
  count: number;
  zFrom: number;
  zTo: number;
  narrow: boolean;
  shared: SharedUniforms;
  introRef: React.MutableRefObject<number>;
}

/** Drifting ink flecks that give the corridor parallax and a sense of scale. */
export const InkDust: React.FC<InkDustProps> = ({
  count,
  zFrom,
  zTo,
  narrow,
  shared,
  introRef,
}) => {
  const dpr = useThree((s) => s.viewport.dpr);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const spreadX = narrow ? 5 : 10;
    const spreadY = narrow ? 6 : 5.5;
    // deterministic pseudo-random so the layout is stable between renders
    let s = 1337;
    const rnd = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rnd() - 0.5) * 2 * spreadX;
      positions[i * 3 + 1] = (rnd() - 0.5) * 2 * spreadY;
      positions[i * 3 + 2] = zFrom + (zTo - zFrom) * rnd();
      seeds[i] = rnd();
      sizes[i] = 0.025 + Math.pow(rnd(), 3) * 0.12;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    g.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    return g;
  }, [count, zFrom, zTo, narrow]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: dustVertex,
        fragmentShader: dustFragment,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: shared.uTime,
          uPixelRatio: { value: dpr },
          uIntro: { value: 0 },
          uInk: { value: new THREE.Color(INK) },
          uClay: { value: new THREE.Color(CLAY) },
          uFogNear: { value: 8 },
          uFogFar: { value: 30 },
        },
      }),
    [shared, dpr]
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  useFrame(() => {
    material.uniforms.uIntro.value = clamp01(introRef.current * 1.4 - 0.2);
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
};
