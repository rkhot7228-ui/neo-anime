import { useEffect, useRef } from 'react';

interface SnowOverlayProps {
  enabled: boolean;
  intensity: number; // 0 to 100
}

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  opacity: number;
}

export function SnowOverlay({ enabled, intensity }: SnowOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-snow',
      enabled ? 'true' : 'false',
    );
  }, [enabled]);

  useEffect(() => {
    if (!enabled || intensity <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.max(12, Math.round((intensity / 100) * 140));
    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.8,
      speedY: 0.6 + Math.random() * 1.6,
      speedX: (Math.random() - 0.5) * 0.6,
      opacity: 0.25 + Math.random() * 0.65,
    }));

    const startTime = performance.now();

    const tick = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Below 100%, gently pulse intensity like snow showers
      const elapsedSec = (now - startTime) / 1000;
      const showerFactor =
        intensity >= 98
          ? 1
          : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsedSec * 0.35));

      for (const f of flakes) {
        f.y += f.speedY * (0.6 + showerFactor * 0.5);
        f.x += f.speedX + Math.sin(f.y * 0.015) * 0.25;
        if (f.y > canvas.height + 6) {
          f.y = -6;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + 6) f.x = -6;
        if (f.x < -6) f.x = canvas.width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${f.opacity * showerFactor})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled, intensity]);

  if (!enabled || intensity <= 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 5,
        pointerEvents: 'none',
      }}
    />
  );
}
