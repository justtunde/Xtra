import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { MotionValue } from 'framer-motion';
import {
  clamp01,
  easeOutExpo,
  lerp,
  smoothstep,
} from '../../lib/webgl';
import { InkDust } from './InkDust';
import { PlateMesh } from './PlateMesh';
import { SilkRibbon } from './SilkRibbon';
import {
  CAMERA_START_Z,
  computeLayout,
  HeroPlate,
  PLATE_SPACING,
  SharedUniforms,
  WORDMARK_Z,
} from './types';
import { Wordmark } from './Wordmark';

export interface HeroCanvasProps {
  plates: HeroPlate[];
  progress: MotionValue<number>;
  /** pause rendering when the hero is off-screen */
  running: boolean;
  lowPower: boolean;
  touch: boolean;
  onActiveChange: (index: number) => void;
  onReady: () => void;
  onOpen: (slug: string) => void;
  /** brand text drawn as the 3D wordmark */
  brand: string;
}

const INTRO_SECONDS = 2.8;
/** fraction of the hero scroll after which the camera holds on the last plate */
const HOLD_AT = 0.93;

/** Fires once every texture inside the surrounding Suspense has resolved. */
const ReadySignal: React.FC<{ onReady: () => void }> = ({ onReady }) => {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
};

interface ExperienceProps extends Omit<HeroCanvasProps, 'running'> {
  narrow: boolean;
}

const Experience: React.FC<ExperienceProps> = ({
  plates,
  progress,
  lowPower,
  touch,
  narrow,
  onActiveChange,
  onOpen,
  brand,
}) => {
  const camera = useThree((s) => s.camera) as import('three').PerspectiveCamera;
  const size = useThree((s) => s.size);

  const fov = narrow ? 50 : 38;
  useEffect(() => {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }, [camera, fov]);

  const layout = useMemo(
    () => computeLayout(plates.length, narrow),
    [plates.length, narrow]
  );

  const zLast = layout.length ? layout[layout.length - 1].z : -10;
  const aspect = size.width / Math.max(size.height, 1);

  // how far from the last plate the camera should finish so it fills the frame
  const zEnd = useMemo(() => {
    const last = layout[layout.length - 1];
    if (!last) return -10;
    const tanHalf = Math.tan((fov * Math.PI) / 360);
    // use the narrower of portrait / landscape assumptions so either fits
    const area = last.area * last.scale * last.scale;
    const hPortrait = Math.sqrt(area / 0.75);
    const wLandscape = Math.sqrt(area * 1.34);
    const dH = (hPortrait * 1.0) / (2 * tanHalf);
    const dW = (wLandscape * 1.14) / (2 * tanHalf * aspect);
    return last.z + Math.max(Math.min(dH, 11), Math.min(dW, 11), 5.2);
  }, [layout, fov, aspect]);

  const wordFont = useMemo(() => {
    const D0 = CAMERA_START_Z - WORDMARK_Z;
    const tanHalf = Math.tan((fov * Math.PI) / 360);
    const visH = 2 * D0 * tanHalf;
    const visW = visH * aspect;
    // longer brand names shrink so they still fit the frame
    const fit = Math.min(1, 4.2 / Math.max(brand.length, 1));
    return Math.min(visW * 0.36, visH * 0.6) * fit;
  }, [fov, aspect, brand]);
  const wordOffsetX = useMemo(() => {
    const D0 = CAMERA_START_Z - WORDMARK_Z;
    const tanHalf = Math.tan((fov * Math.PI) / 360);
    return -2 * D0 * tanHalf * aspect * (narrow ? 0 : 0.05);
  }, [fov, aspect, narrow]);

  const shared = useMemo<SharedUniforms>(
    () => ({ uTime: { value: 0 }, uVel: { value: 0 } }),
    []
  );

  const introRef = useRef(0);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const rig = useRef({ p: 0, prev: 0, vel: 0, introT: 0, idx: -1 });

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const r = rig.current;
    const t = state.clock.elapsedTime;

    // intro timeline
    r.introT += dt;
    introRef.current = easeOutExpo(clamp01(r.introT / INTRO_SECONDS));

    // scroll progress (extra smoothing on top of Lenis) + velocity
    const target = clamp01(progress.get());
    r.p += (target - r.p) * (1 - Math.exp(-dt * 7));
    const rawV = (r.p - r.prev) / Math.max(dt, 1 / 240);
    r.prev = r.p;
    const velNorm = Math.max(-0.8, Math.min(0.8, rawV * 1.3));
    r.vel += (velNorm - r.vel) * (1 - Math.exp(-dt * 7));
    shared.uVel.value = r.vel;
    shared.uTime.value = t;
    progressRef.current = r.p;

    // pointer (or a lazy auto-sway on touch devices)
    const tx = touch ? Math.sin(t * 0.35) * 0.5 : state.pointer.x;
    const ty = touch ? Math.cos(t * 0.27) * 0.25 : state.pointer.y;
    pointerRef.current.x += (tx - pointerRef.current.x) * (1 - Math.exp(-dt * 3.2));
    pointerRef.current.y += (ty - pointerRef.current.y) * (1 - Math.exp(-dt * 3.2));
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // camera flight
    // the flight completes at HOLD_AT, then the camera rests on the final plate
    const pj = clamp01(r.p / HOLD_AT);
    const ep = lerp(pj, smoothstep(0, 1, pj), 0.35);
    const z =
      lerp(CAMERA_START_Z, zEnd, ep) + (1 - introRef.current) * 7.5;
    const settle = 1 - smoothstep(0.84, 1, pj);
    const sway = Math.sin(pj * Math.PI * 3.0) * (narrow ? 0.25 : 0.5);
    const x = (sway + px * (narrow ? 0.3 : 0.65)) * settle;
    const y = (py * 0.38 + Math.sin(pj * Math.PI * 2.0) * 0.14) * settle;
    camera.position.set(x, y, z);
    camera.lookAt(x * 0.35, y * 0.3, z - 8);
    camera.rotateZ(
      (Math.sin(pj * Math.PI * 2.2) * 0.025 - px * 0.012 + r.vel * 0.018) * settle
    );

    // which plate is the camera currently "in front of"?
    // look further ahead as we near the end so the final plate is the active one
    const focus = lerp(5.4, Math.max(zEnd - zLast, 5.4), smoothstep(0.7, 1, pj));
    const probeZ = z - focus;
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < layout.length; i++) {
      const d = Math.abs(layout[i].z - probeZ);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    if (best !== r.idx) {
      r.idx = best;
      onActiveChange(best);
    }
  });

  return (
    <>
      <Wordmark
        text={brand}
        fontSize={wordFont}
        layers={lowPower ? 8 : 14}
        offsetX={wordOffsetX}
        introRef={introRef}
        pointerRef={pointerRef}
        progressRef={progressRef}
      />

      <SilkRibbon
        zFrom={CAMERA_START_Z - 3}
        zTo={zLast - 7}
        narrow={narrow}
        shared={shared}
        introRef={introRef}
      />

      <InkDust
        count={lowPower ? 380 : 900}
        zFrom={CAMERA_START_Z - 2}
        zTo={zLast - 6}
        narrow={narrow}
        shared={shared}
        introRef={introRef}
      />

      {plates.map((plate, i) => (
        <PlateMesh
          key={plate.slug}
          plate={plate}
          index={i}
          layout={layout[i]}
          shared={shared}
          introRef={introRef}
          pointerRef={pointerRef}
          interactive={!touch}
          parting={narrow ? 2.8 : 0}
          onOpen={onOpen}
        />
      ))}
    </>
  );
};

/** Chooses canvas settings from the viewport and mounts the experience. */
const SceneRoot: React.FC<HeroCanvasProps> = (props) => {
  const size = useThree((s) => s.size);
  const narrow = size.width / Math.max(size.height, 1) < 0.85;
  return (
    <Suspense fallback={null}>
      <Experience {...props} narrow={narrow} />
      <ReadySignal onReady={props.onReady} />
    </Suspense>
  );
};

export const HeroCanvas: React.FC<HeroCanvasProps> = (props) => {
  const { running, lowPower } = props;
  return (
    <Canvas
      flat
      dpr={[1, lowPower ? 1.5 : 1.8]}
      frameloop={running ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 38, near: 0.1, far: 90, position: [0, 0, CAMERA_START_Z + 7.5] }}
      style={{ position: 'absolute', inset: 0 }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <SceneRoot {...props} />
    </Canvas>
  );
};

export default HeroCanvas;
