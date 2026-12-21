<script lang="ts" setup>
import { Color, Mesh, Program, Renderer, Triangle, Vec2 } from 'ogl';

const MAX_COLORS = 10;

const {
  colors,
  hover = false,
  speed = 1,
  distortion = 0.8,
  swirl = 0.1,
  grainMixer = 0,
  grainOverlay = 0,
} = defineProps<{
  // 2–10 hex colors, each one becomes a moving point in the mesh
  colors: string[];
  hover?: boolean;
  speed?: number;
  distortion?: number;
  swirl?: number;
  grainMixer?: number;
  grainOverlay?: number;
}>();

const vertex = /* glsl */ `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// Mesh gradient adapted from Paper Shaders (Apache-2.0) — https://github.com/paper-design/shaders
// Changes: opaque sRGB colors, cursor lens, hover boost, grain in screen pixels
const fragment = /* glsl */ `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAspect;
uniform vec3 uColors[${MAX_COLORS}];
uniform float uColorCount;
uniform float uDistortion;
uniform float uSwirl;
uniform float uGrainMixer;
uniform float uGrainOverlay;
uniform vec2 uMouse;
uniform float uMouseStrength;

in vec2 vUv;
out vec4 fragColor;

vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

float hash21(vec2 p) {
  p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Each color orbits on its own Lissajous path, so the blobs never line up
vec2 getPosition(int i, float t) {
  float a = float(i) * 0.37;
  float b = 0.6 + fract(float(i) / 3.0) * 0.9;
  float c = 0.8 + fract(float(i + 1) / 4.0);
  return 0.5 + 0.5 * vec2(sin(t * b + a), cos(t * c + a * 1.5));
}

void main() {
  vec2 uv = vUv;
  vec2 grainUV = gl_FragCoord.xy;

  float mixerGrain = 0.0;
  if (uGrainMixer > 0.0) {
    mixerGrain = 0.4 * uGrainMixer * (valueNoise(grainUV) - 0.5);
  }

  // Offset so the first frame already looks mixed
  float t = 0.5 * (uTime + 41.5);

  // Cursor lens: sample closer to the pointer so the field bulges toward it
  vec2 toMouse = (uv - uMouse) * vec2(uAspect, 1.0);
  float lens = exp(-dot(toMouse, toMouse) / 0.05) * uMouseStrength;
  uv -= (uv - uMouse) * lens * 0.35;

  float radius = smoothstep(0.0, 1.0, length(uv - 0.5));
  float center = 1.0 - radius;
  for (float i = 1.0; i <= 2.0; i++) {
    uv.x += uDistortion * center / i * sin(t + i * 0.4 * smoothstep(0.0, 1.0, uv.y)) * cos(0.2 * t + i * 2.4 * smoothstep(0.0, 1.0, uv.y));
    uv.y += uDistortion * center / i * cos(t + i * 2.0 * smoothstep(0.0, 1.0, uv.x));
  }

  vec2 uvRotated = rotate(uv - 0.5, -3.0 * uSwirl * radius) + 0.5;

  vec3 color = vec3(0.0);
  float totalWeight = 0.0;
  for (int i = 0; i < ${MAX_COLORS}; i++) {
    if (i >= int(uColorCount)) break;
    float dist = pow(length(uvRotated - (getPosition(i, t) + mixerGrain)), 3.5);
    float weight = 1.0 / (dist + 1e-3);
    color += uColors[i] * weight;
    totalWeight += weight;
  }
  color /= max(1e-4, totalWeight);

  if (uGrainOverlay > 0.0) {
    float grain = valueNoise(rotate(grainUV, 1.0) + vec2(3.0));
    grain = mix(grain, valueNoise(rotate(grainUV, 2.0) + vec2(-1.0)), 0.5);
    grain = pow(grain, 1.3);
    float grainV = grain * 2.0 - 1.0;
    float strength = pow((uGrainOverlay <= 1.0 ? uGrainOverlay : sqrt(uGrainOverlay)) * abs(grainV), 0.8);
    color = mix(color, vec3(step(0.0, grainV)), min(1.0, 0.35 * strength));
  }

  fragColor = vec4(color, 1.0);
}`;

// Always 10 slots: OGL caches uniform arrays by length, so the size must not change
const toSlots = (list: string[]) =>
  Array.from(
    { length: MAX_COLORS },
    (_, i) => list[Math.min(i, list.length - 1)] ?? '#000000',
  );

const uniforms = {
  uTime: { value: 0 },
  uAspect: { value: 1 },
  uColors: { value: toSlots(colors).map((hex) => new Color(hex)) },
  uColorCount: { value: Math.min(colors.length, MAX_COLORS) },
  uDistortion: { value: distortion },
  uSwirl: { value: swirl },
  uGrainMixer: { value: grainMixer },
  uGrainOverlay: { value: grainOverlay },
  uMouse: { value: new Vec2(0.5, 0.5) },
  uMouseStrength: { value: 0 },
};

const hoverState = { value: hover ? 1 : 0 };
const containerRef = useTemplateRef<HTMLDivElement>('container');
const colorTweens: (gsap.core.Tween | undefined)[] = [];
let teardown: (() => void) | undefined;

// GSAP treats arrays as a list of targets, and OGL's Color is an array, so tween a plain proxy
const tweenColor = (index: number, target: Color, hex: string) => {
  const to = new Color(hex);
  const proxy = { r: target.r, g: target.g, b: target.b };
  colorTweens[index]?.kill();
  colorTweens[index] = gsap.to(proxy, {
    r: to.r,
    g: to.g,
    b: to.b,
    duration: 1.2,
    ease: 'power2.inOut',
    onUpdate: () => target.set(proxy.r, proxy.g, proxy.b),
  });
};

watch(
  () => colors,
  (next) => {
    uniforms.uColorCount.value = Math.min(next.length, MAX_COLORS);
    toSlots(next).forEach((hex, i) => {
      const target = uniforms.uColors.value[i];
      if (target) tweenColor(i, target, hex);
    });
  },
);

watch(
  () => hover,
  (value) => {
    gsap.to(hoverState, {
      value: value ? 1 : 0,
      duration: 1.2,
      ease: 'power2.out',
      overwrite: true,
    });
  },
);

watch(
  () => grainMixer,
  (value) => (uniforms.uGrainMixer.value = value),
);
watch(
  () => grainOverlay,
  (value) => (uniforms.uGrainOverlay.value = value),
);

onMounted(() => {
  const container = containerRef.value;
  if (!container) return;

  const renderer = new Renderer({
    // dpr: Math.min(window.devicePixelRatio, 2)
    dpr: 1,
    antialias: false,
    depth: false,
  });
  const gl = renderer.gl;
  container.appendChild(gl.canvas);

  const program = new Program(gl, { vertex, fragment, uniforms });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  const pointer = { x: 0.5, y: 0.5, inside: false };
  let raf = 0;
  let last = 0;

  const resize = () => {
    renderer.setSize(container.clientWidth, container.clientHeight);
    uniforms.uAspect.value = gl.canvas.width / Math.max(1, gl.canvas.height);
    renderer.render({ scene: mesh });
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;

    // Hover speeds the flow up and adds distortion and swirl
    const boost = hoverState.value;
    if (!reduceMotion) uniforms.uTime.value += dt * speed * (1 + boost * 1.5);
    uniforms.uDistortion.value = distortion + boost * 0.5;
    uniforms.uSwirl.value = swirl + boost * 0.5;

    // Frame-rate independent easing, so the cursor feels the same at 60 and 120 Hz
    const follow = 1 - Math.exp(-dt / 0.12);
    const mouse = uniforms.uMouse.value;
    mouse.set(
      mouse.x + (pointer.x - mouse.x) * follow,
      mouse.y + (pointer.y - mouse.y) * follow,
    );
    const strength = uniforms.uMouseStrength;
    strength.value +=
      ((pointer.inside ? 1 : 0) - strength.value) * (1 - Math.exp(-dt / 0.4));

    renderer.render({ scene: mesh });
  };

  const start = () => {
    if (raf) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // The canvas sits behind the content, so listen on window instead of the canvas
  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width;
    pointer.y = 1 - (event.clientY - rect.top) / rect.height;
    pointer.inside =
      pointer.x >= 0 && pointer.x <= 1 && pointer.y >= 0 && pointer.y <= 1;
  };
  const onPointerLeave = () => (pointer.inside = false);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  // Stop rendering while scrolled out of view
  const intersectionObserver = new IntersectionObserver(([entry]) =>
    entry?.isIntersecting ? start() : stop(),
  );
  intersectionObserver.observe(container);

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onPointerLeave);

  teardown = () => {
    stop();
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    document.documentElement.removeEventListener(
      'pointerleave',
      onPointerLeave,
    );
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    gl.canvas.remove();
  };
});

onBeforeUnmount(() => {
  teardown?.();
  gsap.killTweensOf(hoverState);
  colorTweens.forEach((tween) => tween?.kill());
});
</script>

<template>
  <div ref="container" class="mesh-gradient" aria-hidden="true" />
</template>

<style lang="scss" scoped>
.mesh-gradient {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;

  :deep(canvas) {
    display: block;
  }
}
</style>
