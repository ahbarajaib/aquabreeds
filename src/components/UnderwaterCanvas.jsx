import { useEffect, useRef } from 'react';

/**
 * Interactive ambient underwater canvas rendering gentle volumetric light rays,
 * rising oxygen micro-bubbles, and graceful schooling fish silhouettes.
 */
export default function UnderwaterCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width * 0.5, y: height * 0.4, active: false };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const bubbleCount = Math.min(48, Math.max(22, Math.floor(width / 35)));
    const bubbles = Array.from({ length: bubbleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.8,
      speed: 0.25 + Math.random() * 0.55,
      swayAmp: 0.3 + Math.random() * 0.6,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.32,
    }));

    const fishCount = 14;
    const fishes = Array.from({ length: fishCount }, (_, idx) => {
      const dir = idx % 2 === 0 ? 1 : -1;
      return {
        x: Math.random() * width,
        y: height * (0.14 + Math.random() * 0.68),
        vx: dir * (0.45 + Math.random() * 0.65),
        vy: (Math.random() - 0.5) * 0.16,
        size: 7 + Math.random() * 7,
        phase: Math.random() * Math.PI * 2,
        hue: idx % 4 === 0 ? '#fb7185' : idx % 3 === 0 ? '#5eead4' : '#34d399',
        alpha: 0.18 + Math.random() * 0.18,
      };
    });

    const drawFish = (f, time) => {
      const angle = Math.atan2(f.vy, f.vx);
      const tailWag = Math.sin(time * 0.006 + f.phase) * 0.35;

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(angle);
      ctx.globalAlpha = f.alpha;

      // Sleek tetra-like silhouette
      ctx.fillStyle = f.hue;
      ctx.beginPath();
      ctx.moveTo(f.size, 0);
      ctx.quadraticCurveTo(f.size * 0.2, -f.size * 0.42, -f.size * 0.8, 0);
      ctx.quadraticCurveTo(f.size * 0.2, f.size * 0.42, f.size, 0);
      ctx.fill();

      // Tail fin
      ctx.beginPath();
      ctx.moveTo(-f.size * 0.7, 0);
      ctx.lineTo(-f.size * 1.35, -f.size * (0.38 + tailWag * 0.3));
      ctx.lineTo(-f.size * 1.15, 0);
      ctx.lineTo(-f.size * 1.35, f.size * (0.38 - tailWag * 0.3));
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle top caustic light shafts
      for (let i = 0; i < 4; i++) {
        const beamX = width * (0.18 + i * 0.22) + Math.sin(time * 0.0004 + i) * 36;
        const grad = ctx.createLinearGradient(beamX, 0, beamX + 90, height * 0.72);
        grad.addColorStop(0, 'rgba(52, 211, 153, 0.065)');
        grad.addColorStop(0.55, 'rgba(45, 212, 191, 0.025)');
        grad.addColorStop(1, 'rgba(4, 16, 14, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(beamX - 40, 0);
        ctx.lineTo(beamX + 60, 0);
        ctx.lineTo(beamX + 200, height * 0.75);
        ctx.lineTo(beamX - 80, height * 0.75);
        ctx.closePath();
        ctx.fill();
      }

      // Schooling fish drift + gentle mouse avoidance
      for (const f of fishes) {
        if (mouse.active) {
          const dx = f.x - mouse.x;
          const dy = f.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            f.vx += (dx / dist) * 0.035;
            f.vy += (dy / dist) * 0.035;
          }
        }

        // Keep speed natural
        const speed = Math.hypot(f.vx, f.vy);
        if (speed > 1.35) {
          f.vx = (f.vx / speed) * 1.35;
          f.vy = (f.vy / speed) * 1.35;
        } else if (speed < 0.4) {
          f.vx *= 1.02;
        }

        f.vy += Math.sin(time * 0.0015 + f.phase) * 0.003;
        f.vy *= 0.99;

        f.x += f.vx;
        f.y += f.vy;

        if (f.x > width + 40) f.x = -40;
        if (f.x < -40) f.x = width + 40;
        if (f.y < 50) f.vy += 0.02;
        if (f.y > height - 60) f.vy -= 0.02;

        drawFish(f, time);
      }

      // Rising oxygen pearls
      for (const b of bubbles) {
        b.y -= b.speed;
        b.x += Math.sin(time * 0.002 + b.swayPhase) * b.swayAmp * 0.35;

        if (b.y < -12) {
          b.y = height + 12;
          b.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 243, 208, ${b.alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236, 253, 245, ${b.alpha * 1.2})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
