import { useEffect, useRef, useState } from 'react';
import source from './glass.frag?raw';

function renderer(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, code] of [
    [
      gl.VERTEX_SHADER,
      `#version 300 es
 void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`,
    ],
    [gl.FRAGMENT_SHADER, source],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader) ?? 'Shader');
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error('WebGL link failed');
  gl.useProgram(program);
  const a = gl.getUniformLocation(program, 'angle'),
    r = gl.getUniformLocation(program, 'resolution');
  return {
    dispose: () => gl.deleteProgram(program),
    paint: (degrees: number, width: number) => {
      const height = Math.round((width * 7) / 6.4);
      if (gl.canvas.width !== width) {
        gl.canvas.width = width;
        gl.canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(r, width, height);
      gl.uniform1f(a, (degrees * Math.PI) / 180);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
export default function Glass() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, enable] = useState(false);
  const [degrees, set] = useState(0);
  const start = useRef<number | null>(null);
  const draw = useRef<(n: number) => void>(() => {});
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    if (!gl) return;
    let scene: ReturnType<typeof renderer>;
    try {
      scene = renderer(gl);
    } catch {
      return;
    }
    let frame = 0,
      timer = 0;
    const finish = (n: number) =>
      scene.paint(
        n,
        Math.min(
          1400,
          Math.round(canvas.clientWidth * Math.max(1.5, devicePixelRatio)),
        ),
      );
    draw.current = (n) => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      frame = requestAnimationFrame(() =>
        scene.paint(n, Math.min(480, canvas.clientWidth)),
      );
      timer = window.setTimeout(() => finish(n), 150);
    };
    const lost = () => enable(false);
    canvas.addEventListener('webglcontextlost', lost);
    finish(0);
    enable(true);
    return () => {
      canvas.removeEventListener('webglcontextlost', lost);
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      scene.dispose();
    };
  }, []);
  function rotate(n: number) {
    const d = ((Math.round(n) % 360) + 360) % 360;
    set(d);
    draw.current(d);
  }
  return (
    <div className={'glass ' + (active ? 'ready' : '')}>
      <canvas ref={ref} aria-hidden="true" />
      {active && (
        <div
          className="drag"
          role="slider"
          tabIndex={0}
          aria-label="Rotate glass sculpture"
          aria-valuemin={0}
          aria-valuemax={359}
          aria-valuenow={degrees}
          onKeyDown={(e) => {
            const keys: Record<string, number> = {
              ArrowRight: degrees + 10,
              ArrowUp: degrees + 10,
              ArrowLeft: degrees - 10,
              ArrowDown: degrees - 10,
              Home: 0,
              End: 359,
            };
            if (e.key in keys) {
              e.preventDefault();
              rotate(keys[e.key]);
            }
          }}
          onPointerDown={(e) => {
            start.current = e.clientX - degrees;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (start.current !== null) rotate(e.clientX - start.current);
          }}
          onLostPointerCapture={() => (start.current = null)}
        >
          <b>Drag</b>
        </div>
      )}
    </div>
  );
}
