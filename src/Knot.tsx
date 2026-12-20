import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './hooks/useMediaQuery';

// Sample the trefoil and its tangents once. Project a circular section
// normal to each tangent as an ellipse and paint from back to front.
const rings = Array.from({ length: 340 }, (_, i) => {
  const t = (i * Math.PI * 2) / 340;
  const { sin: s, cos: c } = Math;
  return [
    s(t) + 2 * s(2 * t),
    c(t) - 2 * c(2 * t),
    -1.32 * s(3 * t),
    c(t) + 4 * c(2 * t),
    -s(t) + 4 * s(2 * t),
    -3.96 * c(3 * t),
  ];
});

export default function Knot() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pose = useRef({ time: 0, tilt: 0 });
  const reduce = useReducedMotion();
  const [override, setOverride] = useState<boolean>();
  const on = override ?? !reduce;
  useEffect(() => setOverride(undefined), [reduce]);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let frame = 0,
      last = 0,
      time = pose.current.time,
      target = 0,
      tilt = pose.current.tilt,
      visible = false;
    function draw(now: number) {
      if (!ctx) return;
      if (on && visible) frame = requestAnimationFrame(draw);
      if (last && now - last < 24) return;
      time += last ? Math.min(50, now - last) * 0.00045 : 0;
      last = now;
      if (on) tilt += (target - tilt) * 0.09;
      const { sin, cos } = Math;
      const a = 0.32 * sin(time) + tilt,
        b = 0.28 * cos(time * 0.8),
        roll = -0.47 + 0.24 * sin(time * 0.6);
      function rotate(x: number, y: number, z: number) {
        const u = x * cos(a) + z * sin(a),
          v = z * cos(a) - x * sin(a);
        const w = y * cos(b) - v * sin(b);
        return [
          u * cos(roll) - w * sin(roll),
          w * cos(roll) + u * sin(roll),
          y * sin(b) + v * cos(b),
        ];
      }
      const size = canvas.width;
      ctx.setTransform(size / 800, 0, 0, size / 800, size / 2, size / 2);
      ctx.clearRect(-400, -400, 800, 800);
      ctx.fillStyle = '#0b100e';
      ctx.lineWidth = 1.45;
      const sections = rings.map(([x, y, z, i, j, k]) => [
        ...rotate(x, y, z),
        ...rotate(i, j, k),
      ]);
      sections.sort((l, r) => l[2] - r[2]);
      for (const [x, y, z, i, j, k] of sections) {
        const r = 84 + 5 * sin(time + y);
        ctx.beginPath();
        ctx.ellipse(
          x * 95,
          y * 95,
          r,
          (r * Math.abs(k)) / Math.hypot(i, j, k),
          Math.atan2(j, i) + Math.PI / 2,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        ctx.strokeStyle =
          'hsl(' + (95 - z * 21) + ' 95% ' + (52 + z * 12) + '%)';
        ctx.stroke();
      }
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      last = 0;
      if (visible) draw(performance.now());
    });
    observer.observe(canvas);
    canvas.onpointermove = (e) => {
      target = (e.offsetX / canvas.clientWidth - 0.5) * 1.1;
    };
    canvas.onpointerleave = () => {
      target = 0;
    };
    return () => {
      pose.current = { time, tilt };
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.onpointermove = canvas.onpointerleave = null;
    };
  }, [on]);
  return (
    <div className="art">
      <canvas ref={ref} width="1100" height="1100" aria-hidden="true" />
      <button
        className="motion"
        aria-label={on ? 'Pause animation' : 'Play animation'}
        onClick={() => setOverride(!on)}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={on ? 'M4 2h3v12H4zM10 2h3v12h-3z' : 'M3 2l11 6-11 6z'} />
        </svg>
      </button>
    </div>
  );
}
