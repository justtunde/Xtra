import * as THREE from 'three';

export interface HeroPlate {
  slug: string;
  title: string;
  category: string;
  year: string;
  imageUrl: string;
}

export interface PlateLayout {
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotZ: number;
  scale: number;
  /** nominal area of the sheet in world units² */
  area: number;
}

/** Uniforms shared by every material so a single useFrame updates them all. */
export interface SharedUniforms {
  [key: string]: THREE.IUniform;
  uTime: THREE.IUniform<number>;
  uVel: THREE.IUniform<number>;
}

export const BONE = '#EFE9DF';
export const INK = '#141312';
export const CLAY = '#B8593A';
export const CLAY_SOFT = '#DFC3B6';

/** z of the first plate and spacing between plates along the corridor */
export const PLATE_SPACING = 4.6;
export const FIRST_PLATE_Z = -1.2;
export const WORDMARK_Z = 0.4;
export const CAMERA_START_Z = 7.4;

export function computeLayout(count: number, narrow: boolean): PlateLayout[] {
  const area = narrow ? 6.4 : 10.4;
  // On a narrow screen every plate sits near the centre line, so the plate
  // before the finale would hide it. Give the finale extra clear space so the
  // camera has fully passed the previous plate before the last one fills the frame.
  const finaleGap = narrow ? 11.5 : PLATE_SPACING;
  return Array.from({ length: count }, (_, i) => {
    const isLast = i === count - 1 && count > 2;
    const side = i % 2 === 0 ? 1 : -1; // +1 = right-hand side
    const spread = narrow ? 0.85 : 2.35 + 0.3 * Math.sin(i * 1.7);
    const z = isLast
      ? FIRST_PLATE_Z - (i - 1) * PLATE_SPACING - finaleGap
      : FIRST_PLATE_Z - i * PLATE_SPACING;
    return {
      x: isLast ? 0 : side * spread,
      y: isLast ? 0 : 0.18 * Math.sin(i * 2.1 + 0.6),
      z,
      rotY: isLast ? 0 : -side * 0.3,
      rotZ: isLast ? 0 : side * 0.045,
      scale: isLast ? 1.28 : 1,
      area,
    };
  });
}
