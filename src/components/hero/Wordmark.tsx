import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import playfair500 from '@fontsource/playfair-display/files/playfair-display-latin-500-normal.woff?url';
import { clamp01, lerp, smoothstep } from '../../lib/webgl';
import { CLAY, INK, WORDMARK_Z } from './types';

interface WordmarkProps {
  text: string;
  fontSize: number;
  layers: number;
  offsetX: number;
  introRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  progressRef: React.MutableRefObject<number>;
}


/**
 * "Xtra" built as a stack of text layers — the ink face sits on a terracotta
 * extrusion. As the camera drifts and the pointer moves, the layers shear
 * apart and the letters read as solid 3D forms. The camera flies *through*
 * them, so they dissolve as it closes in rather than flashing black.
 */
export const Wordmark: React.FC<WordmarkProps> = ({
  text,
  fontSize,
  layers: LAYERS,
  offsetX,
  introRef,
  pointerRef,
  progressRef,
}) => {
  const group = useRef<THREE.Group>(null);
  const layerRefs = useRef<Array<{ fillOpacity: number } | null>>([]);
  const layerGroups = useRef<Array<THREE.Object3D | null>>([]);

  const STEP = 0.7 / LAYERS;

  const colors = useMemo(() => {
    const front = new THREE.Color(INK);
    const back = new THREE.Color(CLAY);
    return Array.from({ length: LAYERS }, (_, k) => {
      if (k === 0) return front.clone();
      const t = (k - 1) / (LAYERS - 2);
      // clay at the face edge fading toward a deep brown at the rear
      return back.clone().lerp(new THREE.Color('#3a1a10'), t * 0.85);
    });
  }, [LAYERS]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const intro = introRef.current;
    const camZ = state.camera.position.z;
    const dist = camZ - WORDMARK_Z;
    // the title lifts away like a curtain as the camera glides in beneath it
    const lift = 1 - smoothstep(2.8, 7.0, dist);
    const opacity = clamp01(intro * 1.8 - 0.1) * smoothstep(1.0, 2.4, dist);

    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    g.rotation.y = px * 0.16 + Math.sin(state.clock.elapsedTime * 0.35) * 0.03;
    g.rotation.x = -py * 0.08 - lift * 0.5;
    g.position.y = 0.15 + lift * lift * 8.5;
    void progressRef;

    for (let k = 0; k < LAYERS; k++) {
      const t = layerRefs.current[k];
      const o = layerGroups.current[k];
      if (t) t.fillOpacity = opacity;
      if (o) {
        // layers fan out while assembling, then close up into a solid
        o.position.z = -k * STEP * lerp(5, 1, intro);
      }
    }
  });

  return (
    <group ref={group} position={[offsetX, 0.15, WORDMARK_Z]}>
      {colors.map((color, k) => (
        <group
          key={k}
          ref={(el) => {
            layerGroups.current[k] = el;
          }}
        >
          <Text
            ref={(el: unknown) => {
              layerRefs.current[k] = el as { fillOpacity: number } | null;
            }}
            font={playfair500}
            fontSize={fontSize}
            letterSpacing={-0.03}
            anchorX="center"
            anchorY="middle"
            color={color}
            fillOpacity={0}
            material-toneMapped={false}
          >
            {text}
          </Text>
        </group>
      ))}
    </group>
  );
};
