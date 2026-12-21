"use client";

import { useEffect, useRef } from "react";

// The app's reeded glass (veil repo, app/ui/glass.frag), ported to WebGL and scaled up for a page:
//   Gradient  a big top-right bloom with a tail, and smaller blobs, warped by scrolling noise so their outlines morph as they drift
//   Glass     diagonal strips; each is one full dome, so light bends across its whole width
//             (squircle slope -> Snell refraction, n = 1.5), with a rim catch-light and a shaded side
//   Dither    interleaved-gradient noise, 16 levels per channel, then light grain
// Colours, lightest → darkest: #dabbe9 #5359bb #353974 #202129
const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_dpr;
uniform float u_time;
uniform vec2 u_mouse; // eased pointer, -1..1 from the middle of the window

const float ANGLE = -0.66;                  // same lean as the app
const float STRIPS = 11.0, MIN_STRIP = 80.0; // across the width; CSS px floor for phones
const float BEND = 0.95;                    // max refraction, in strip widths
const float FLOW = 0.35;

vec3 C0 = vec3(0.855, 0.733, 0.914); // #dabbe9
vec3 C1 = vec3(0.325, 0.349, 0.733); // #5359bb
vec3 C2 = vec3(0.208, 0.224, 0.455); // #353974
vec3 C3 = vec3(0.125, 0.129, 0.161); // #202129

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

vec3 ramp(float t) {
  if (t < 0.35) return mix(C0, C1, t / 0.35);
  if (t < 0.68) return mix(C1, C2, (t - 0.35) / 0.33);
  return mix(C2, C3, (t - 0.68) / 0.32);
}

// One soft blob: 0 at its core, 1 at its edge. c and r are x: share of the width, y: share of
// the shorter side. Each drifts sideways on its own phase, and leans with the mouse by its depth.
float blob(vec2 q, vec2 k, vec2 c, vec2 r, float phase, float depth) {
  float tt = u_time * FLOW;
  c += vec2(0.07 * sin(tt * 0.7 + phase), 0.03 * cos(tt * 0.5 + phase * 1.7));
  c += u_mouse * vec2(0.05, 0.03) * depth;
  return length((q - c * vec2(k.x, 1.0)) / (r * vec2(k.x, 1.0)));
}

// Smooth minimum, so blobs melt together where they meet.
float smin(float a, float b) {
  float h = clamp(0.5 + 0.5 * (b - a) / 0.25, 0.0, 1.0);
  return mix(b, a, h) - 0.25 * h * (1.0 - h);
}

vec3 gradient(vec2 uv) {
  float tt = u_time * FLOW;
  // Heights are in units of the shorter side, so on a tall phone hero the glow stays near the top.
  vec2 k = u_res / min(u_res.x, u_res.y);
  vec2 p = uv * k * 2.2;
  vec2 w = vec2(noise(p + vec2(tt * 0.6, tt * 0.2)), noise(p + 7.3 - vec2(tt * 0.3, tt * 0.5))) - 0.5;
  vec2 q = uv * k + w * vec2(0.30, 0.16);
  // The big bloom in the top right with a tail running left under the nav (same phase and depth, so
  // they move as one), then medium blobs scattered around. The added constant dims a blob: the ones
  // on the left sit behind text, so they stay deep blue and never reach lilac.
  float t =   blob(q, k, vec2(0.87, 0.10), vec2(0.45, 0.54), 0.0, 0.6);
  t = smin(t, blob(q, k, vec2(0.58, 0.06), vec2(0.42, 0.27), 0.0, 0.6) + 0.06);
  t = smin(t, blob(q, k, vec2(0.42, 0.10), vec2(0.24, 0.22), 3.4, 1.0) + 0.26);
  t = smin(t, blob(q, k, vec2(0.10, 0.05), vec2(0.22, 0.25), 0.9, 1.0) + 0.42);
  t = smin(t, blob(q, k, vec2(0.96, 0.68), vec2(0.30, 0.27), 2.1, 0.8) + 0.06);
  t = smin(t, blob(q, k, vec2(0.62, 0.86), vec2(0.34, 0.26), 5.3, 1.0) + 0.08);
  t = smin(t, blob(q, k, vec2(0.20, 0.92), vec2(0.26, 0.22), 1.2, 0.8) + 0.36);
  return ramp(clamp((t - 0.5) * 1.25 + 0.5, 0.0, 1.0));
}

// Squircle dome slope -> refraction angle. x: 0 rim, 1 flat.
float bendAt(float x) {
  float u = 1.0 - clamp(x, 0.0, 1.0);
  float den = pow(1.0 - pow(u, 4.0), 0.75);
  if (den < 1e-6) return 0.0;
  float ti = atan(min(u * u * u / den, 8.0));
  return sin(ti - asin(sin(ti) / 1.5));
}

// frag: px from the top left. nudge: px across the strips, for antialiasing their edges.
vec3 glass(vec2 frag, float nudge) {
  vec2 across = vec2(cos(ANGLE), -sin(ANGLE));
  float sw = max(u_res.x / STRIPS, MIN_STRIP * u_dpr);
  float s = fract((dot(frag, across) + nudge) / sw);
  float depth = min(s, 1.0 - s) * 2.0;
  float dir = s < 0.5 ? 1.0 : -1.0;
  float shift = BEND * sw * clamp(bendAt(depth) * 1.35, -1.0, 1.0) * dir;
  vec3 col = gradient((frag + across * shift) / u_res);
  col = mix(col, vec3(1.0), 0.14 * clamp(1.0 - s / 0.05, 0.0, 1.0));   // rim catch-light
  col = mix(col, vec3(0.0), 0.38 * clamp((s - 0.5) / 0.5, 0.0, 1.0));  // shaded side
  return col;
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
  vec3 col = 0.5 * (glass(frag, -0.35) + glass(frag, 0.35));

  // Last, in screen space, so the glass never bends the pattern.
  vec2 px = floor(frag / max(u_dpr, 1.0));
  float bn = fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715))));
  col = floor(clamp(col, 0.0, 1.0) * 15.0 + bn) / 15.0;
  col += (hash(px * 1.37) - 0.5) * 0.05;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

const VERT = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

/** Animated shader background. Fills its positioned parent. ~30 fps, paused off-screen,
 *  in background tabs and under prefers-reduced-motion (one still frame). */
export function GlassGlow({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!gl) return; // CSS background on the canvas stays as the fallback

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uDpr = gl.getUniformLocation(prog, "u_dpr");
    const uTime = gl.getUniformLocation(prog, "u_time");

    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    // Mouse: blobs lean a little with the pointer. Scroll: the drift runs up to ~4x while scrolling.
    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let kick = 0,
      boost = 0;
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = (e.clientX / innerWidth) * 2 - 1;
      target.y = (e.clientY / innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      kick = 3;
    };

    let t = 12, // same opening frame as the app
      last = 0,
      raf = 0,
      onScreen = true;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const draw = () => {
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uDpr, dpr);
      draw();
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // ~30 fps is plenty for a slow drift
      const dt = Math.min((now - last) / 1000, 0.1);
      const ease = 1 - Math.exp(-dt * 3);
      mouse.x += (target.x - mouse.x) * ease;
      mouse.y += (target.y - mouse.y) * ease;
      kick *= Math.exp(-dt * 3);
      boost += (kick - boost) * (1 - Math.exp(-dt * 8));
      t += dt * (1 + boost);
      last = now;
      draw();
    };
    const sync = () => {
      const run = onScreen && !document.hidden && !reduce.matches;
      if (run && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    reduce.addEventListener("change", sync);
    sync();

    // No loseContext() here: React dev mounts twice and would get the dead context back.
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden
        className={`absolute inset-0 size-full ${className}`}
        style={{
          background:
            "radial-gradient(60% 70% at 76% 30%, #5359bb, #353974 55%, #202129)",
        }}
      />
    </>
  );
}
