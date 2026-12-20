import { useEffect, useRef, useState } from 'react';
import vertex from './fibers.vert?raw';
import { useReducedMotion } from './hooks/useMediaQuery';

const fragment = `#version 300 es
precision highp float;precision highp int;
uniform int pass;
in vec3 tint;
in float alpha;
in float edge;
out vec4 pixel;
void main(){
 float fade=pass==2?1.-smoothstep(.0,.5,length(gl_PointCoord-.5)):1.-abs(edge);
 pixel=vec4(tint*alpha*fade,1.);
}`;

function makeRenderer(canvas: HTMLCanvasElement, variant: number) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      return;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    return;
  }
  gl.useProgram(program);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const time = uniform('time'),
    pointer = uniform('pointer'),
    pass = uniform('pass');
  const aspect = uniform('aspect'),
    layers = uniform('layers');
  gl.uniform1f(uniform('variant'), variant);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.clearColor(0.012, 0.027, 0.086, 1);
  return {
    dispose: () => gl.deleteProgram(program),
    paint: (t: number, x: number, y: number) => {
      const count = canvas.width < 850 ? 102 : 164;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(aspect, canvas.width / canvas.height);
      gl.uniform1f(layers, count);
      gl.uniform1f(time, t);
      gl.uniform2f(pointer, x, y);
      for (let n = 0; n < 3; n++) {
        gl.uniform1i(pass, n);
        gl.drawArraysInstanced(
          n === 2 ? gl.POINTS : gl.TRIANGLE_STRIP,
          0,
          n === 2 ? 29 : 362,
          count * 3,
        );
      }
    },
  };
}
export default function Fibers({
  variant = 0,
  paused = false,
}: {
  variant?: number;
  paused?: boolean;
}) {
  const [fallback, showFallback] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (fallback) return;
    const c = ref.current!,
      parent = c.parentElement!;
    const scene = makeRenderer(c, variant);
    if (!scene) {
      showFallback(true);
      return;
    }
    const lost = () => showFallback(true);
    c.addEventListener('webglcontextlost', lost);
    let frame = 0,
      visible = false,
      last = 0,
      x = 0.5,
      y = 0,
      tx = 0.5,
      ty = 0;
    const move = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height - 0.5;
    };
    const reset = () => {
      ty = 0;
    };
    const draw = (now: number) => {
      if (!visible) return;
      if (!paused && !reduce) frame = requestAnimationFrame(draw);
      if (last && now - last < (variant ? 40 : 15)) return;
      clock.current += last ? Math.min(65, now - last) / 1000 : 0;
      last = now;
      x += (tx - x) * 0.1;
      y += (ty - y) * 0.1;
      scene.paint(clock.current, x, y);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible) frame = requestAnimationFrame(draw);
    };
    const size = new ResizeObserver(() => {
      const scale = Math.min(
        variant ? 1 : 1.7,
        devicePixelRatio,
        1700 / c.clientWidth,
      );
      c.width = Math.round(c.clientWidth * scale);
      c.height = Math.round(c.clientHeight * scale);
      restart();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    size.observe(c);
    observer.observe(c);
    parent.addEventListener('pointermove', move);
    parent.addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      scene.dispose();
      c.removeEventListener('webglcontextlost', lost);
      parent.removeEventListener('pointermove', move);
      parent.removeEventListener('pointerleave', reset);
    };
  }, [reduce, variant, paused, fallback]);
  if (fallback)
    return (
      <svg
        aria-hidden="true"
        className="fibers backup"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            fill="none"
            stroke={i % 2 ? '#817eff' : '#7adbff'}
            opacity=".58"
            d={
              'M-50 ' +
              (380 + i * 2) +
              ' C300 ' +
              (40 + i * 7) +
              ' 650 ' +
              (620 - i * 8) +
              ' 1050 ' +
              i * 3
            }
            style={{
              animationDelay: -i * 0.04 + 's',
              animationPlayState: paused ? 'paused' : 'running',
            }}
          />
        ))}
      </svg>
    );
  return <canvas className="fibers" aria-hidden="true" ref={ref} />;
}
