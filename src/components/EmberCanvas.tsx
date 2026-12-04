import { useEffect, useRef } from 'react';

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  hue: number;
}

export function EmberCanvas({ density = 48, className = '' }: { density?: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const spawn = (randomY = false): EmberParticle => {
      const isBlue = Math.random() > 0.48;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(0.6 + Math.random() * 1.4),
        radius: 1 + Math.random() * 2.4,
        alpha: 0.4 + Math.random() * 0.6,
        decay: 0.0015 + Math.random() * 0.003,
        hue: isBlue ? 205 + Math.random() * 22 : 350 + Math.random() * 14,
      };
    };

    const particles: EmberParticle[] = Array.from({ length: density }, () => spawn(true));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(p.y * 0.015) * 0.25;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y < -20) {
          particles[i] = spawn(false);
          continue;
        }

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.5);
        glow.addColorStop(0, `hsla(${p.hue}, 100%, 72%, ${p.alpha})`);
        glow.addColorStop(0.5, `hsla(${p.hue}, 95%, 54%, ${p.alpha * 0.45})`);
        glow.addColorStop(1, `hsla(${p.hue}, 95%, 42%, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [density]);

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} />;
}
