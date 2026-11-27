/**
 * GLSL for the immersive hero. Everything is hand-rolled shader material so the
 * paper plates can flutter, curl and ripple like real fabric/paper, and so
 * distance fog can dissolve into the page's bone colour.
 */

/* -------------------------------------------------------------------------- */
/*  Paper plate (illustration)                                                */
/* -------------------------------------------------------------------------- */

const PLATE_DISPLACE = /* glsl */ `
  uniform float uTime;
  uniform float uVel;
  uniform float uHover;
  uniform vec2  uMouse;
  uniform float uIntro;
  uniform float uSeed;

  vec3 displacePlate(vec3 p, vec2 uv) {
    float hem = 1.0 - uv.y;
    // idle breathing flutter, strongest at the hem
    float idle = sin(uv.y * 2.2 + uTime * 0.9 + uv.x * 1.7 + uSeed) * 0.028 * (0.35 + hem);
    // a whip that travels up the sheet when scrolling fast
    float whip = sin(uv.y * 3.4 - uTime * 4.2 + uv.x * 2.0 + uSeed) * uVel * 0.17 * (0.3 + hem);
    // paper edges curl away with velocity
    float edge = abs(uv.x - 0.5) * 2.0;
    float curl = edge * edge * uVel * -0.34;
    // hover ripple radiating from the cursor
    float d = distance(uv, uMouse);
    float ripple = sin(d * 30.0 - uTime * 5.5) * exp(-d * 5.0) * uHover * 0.07;
    // assemble animation: the sheet starts crumpled and flattens out
    float crumple = (1.0 - uIntro) * sin(uv.x * 7.0 + uv.y * 5.0 + uSeed) * 0.55;
    p.z += idle + whip + curl + ripple + crumple;
    return p;
  }
`;

export const plateVertex = /* glsl */ `
  ${PLATE_DISPLACE}
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec3 p = displacePlate(position, uv);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const plateFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3  uFog;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uVel;
  uniform float uHover;
  uniform float uIntro;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vec2 c = vUv - 0.5;
    vec2 uv = 0.5 + c * (1.0 - 0.05 * uHover);

    // chromatic split that widens with scroll velocity
    float ca = 0.0007 + 0.0018 * abs(uVel);
    float r = texture2D(uMap, uv + vec2(ca, 0.0)).r;
    float g = texture2D(uMap, uv).g;
    float b = texture2D(uMap, uv - vec2(ca, 0.0)).b;
    vec3 col = vec3(r, g, b);

    // slightly darker deckled rim so each sheet reads as real paper
    vec2 e = min(vUv, 1.0 - vUv);
    float rim = smoothstep(0.0, 0.01, min(e.x, e.y));
    col = mix(col * 0.80, col, rim);

    // warm lift under the cursor
    col = mix(col, col * 1.04 + vec3(0.02, 0.008, 0.0), uHover);

    // dissolve into the page colour with depth (and while assembling)
    float f = smoothstep(uFogNear, uFogFar, vDepth);
    col = mix(col, uFog, clamp(f * 0.94 + (1.0 - uIntro), 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export const shadowFragment = /* glsl */ `
  uniform vec3  uFog;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uIntro;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vec2 e = min(vUv, 1.0 - vUv);
    float edge = smoothstep(0.0, 0.2, min(e.x, e.y));
    float f = 1.0 - smoothstep(uFogNear, uFogFar, vDepth);
    float a = edge * 0.2 * f * uIntro;
    gl_FragColor = vec4(vec3(0.07, 0.06, 0.05), a);
    #include <colorspace_fragment>
  }
`;

/* -------------------------------------------------------------------------- */
/*  Silk ribbon                                                               */
/* -------------------------------------------------------------------------- */

export const ribbonVertex = /* glsl */ `
  uniform float uTime;
  uniform float uVel;
  uniform float uIntro;
  attribute float aAlong;
  attribute float aAcross;
  varying vec3 vPos;
  varying vec3 vView;
  varying float vDepth;
  varying float vAlong;
  varying float vAcross;

  void main() {
    vec3 p = position;
    // travelling ripples + a fast "whip" when the visitor scrolls hard
    float wave  = sin(aAlong * 70.0 - uTime * 1.6 + aAcross * 5.0) * 0.07;
    float wave2 = sin(aAlong * 31.0 + uTime * 0.9 + aAcross * 9.0) * 0.05;
    float whip  = sin(aAlong * 90.0 - uTime * 6.0) * uVel * 0.22;
    vec3 n = normalize(normal);
    p += n * (wave + wave2 + whip) * uIntro;
    p *= mix(0.6, 1.0, uIntro);

    vec4 world = modelMatrix * vec4(p, 1.0);
    vec4 mv = viewMatrix * world;
    vPos = world.xyz;
    vView = normalize(cameraPosition - world.xyz);
    vDepth = -mv.z;
    vAlong = aAlong;
    vAcross = aAcross;
    gl_Position = projectionMatrix * mv;
  }
`;

export const ribbonFragment = /* glsl */ `
  uniform vec3  uFog;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uIntro;
  varying vec3 vPos;
  varying vec3 vView;
  varying float vDepth;
  varying float vAlong;
  varying float vAcross;

  void main() {
    // flat-shaded normal from screen-space derivatives so the ripples catch light
    vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
    if (dot(n, vView) < 0.0) n = -n;

    vec3 L = normalize(vec3(0.45, 0.85, 0.55));
    float diff = clamp(dot(n, L) * 0.5 + 0.5, 0.0, 1.0);
    float fres = pow(1.0 - clamp(dot(n, vView), 0.0, 1.0), 2.6);
    vec3 H = normalize(L + vView);
    float spec = pow(clamp(dot(n, H), 0.0, 1.0), 42.0);

    // terracotta silk shading into charcoal, like the colours in her plates
    vec3 deep  = vec3(0.045, 0.020, 0.012);
    vec3 clay  = vec3(0.47, 0.145, 0.065);
    vec3 glow  = vec3(0.86, 0.40, 0.20);
    vec3 col = mix(deep, clay, smoothstep(0.18, 0.78, diff));
    col += glow * fres * 0.45;
    col += vec3(1.0, 0.82, 0.66) * spec * 0.55;

    // soft feathered selvedge on the long edges
    float selvedge = smoothstep(0.0, 0.05, min(vAcross, 1.0 - vAcross));
    col *= mix(0.7, 1.0, selvedge);

    float f = smoothstep(uFogNear, uFogFar, vDepth);
    col = mix(col, uFog, clamp(f * 0.96 + (1.0 - uIntro), 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

/* -------------------------------------------------------------------------- */
/*  Ink dust                                                                  */
/* -------------------------------------------------------------------------- */

export const dustVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uIntro;
  attribute float aSeed;
  attribute float aSize;
  varying float vSeed;
  varying float vDepth;

  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.25 + aSeed * 40.0) * 0.35;
    p.y += cos(uTime * 0.31 + aSeed * 23.0) * 0.30 + mod(uTime * 0.05 * (0.4 + aSeed), 1.0) * 0.0;
    p.z += sin(uTime * 0.2 + aSeed * 11.0) * 0.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    vSeed = aSeed;
    gl_PointSize = aSize * uPixelRatio * (260.0 / max(-mv.z, 0.5)) * uIntro;
    gl_Position = projectionMatrix * mv;
  }
`;

export const dustFragment = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uClay;
  uniform float uFogNear;
  uniform float uFogFar;
  varying float vSeed;
  varying float vDepth;
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float d = length(q);
    // slightly irregular blot rather than a perfect disc
    float blot = 0.5 - 0.06 * sin(atan(q.y, q.x) * 5.0 + vSeed * 30.0);
    float a = smoothstep(blot, blot - 0.18, d);
    if (a < 0.01) discard;
    vec3 col = mix(uInk, uClay, step(0.62, vSeed));
    float fade = 1.0 - smoothstep(uFogNear, uFogFar, vDepth);
    gl_FragColor = vec4(col, a * 0.7 * fade);
    #include <colorspace_fragment>
  }
`;
