import { useEffect, useRef } from 'react';
import {
  createInitialBubbles,
  createInitialFish,
  drawFish,
  updateFishPhysics,
} from '../canvas/fishSimulation';
import {
  drawLightShafts,
  drawPointerGlow,
  updateAndDrawAmbientBubbles,
  updateAndDrawBurstBubbles,
  updateAndDrawRipples,
} from '../canvas/underwaterEffects';

const GLOW_RADIUS = 135;
const MAX_RIPPLES = 6;
const MAX_BURST_BUBBLES = 12;

export default function UnderwaterCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const configureCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvasSize();

    const pointer = {
      x: width * 0.5,
      y: height * 0.4,
      strength: 0,
      lastActiveAt: 0,
      lastRippleX: -999,
      lastRippleY: -999,
      lastRippleAt: 0,
      lastTouchAt: 0,
    };

    const ripples = [];
    const burstBubbles = [];
    const fishes = createInitialFish(width, height);
    const bubbles = createInitialBubbles(width, height);

    const spawnRipple = (x, y, isTap) => {
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({
        x,
        y,
        r: isTap ? 8 : 6,
        maxR: isTap ? 68 : 48,
        speed: isTap ? 1.6 : 1.15,
        alpha: isTap ? 0.45 : 0.26,
      });

      const burstCount = isTap ? 3 : 1;
      for (let i = 0; i < burstCount; i++) {
        if (burstBubbles.length >= MAX_BURST_BUBBLES) burstBubbles.shift();
        burstBubbles.push({
          x: x + (Math.random() - 0.5) * 22,
          y: y + (Math.random() - 0.5) * 14,
          r: 1.2 + Math.random() * 2.2,
          vx: (Math.random() - 0.5) * 0.45,
          vy: -(0.75 + Math.random() * 0.85),
          alpha: 0.55 + Math.random() * 0.25,
        });
      }
    };

    const activatePointer = (x, y, isTap) => {
      const now = performance.now();
      pointer.x = x;
      pointer.y = y;
      pointer.strength = 1;
      pointer.lastActiveAt = now;

      if (isTap) {
        pointer.lastRippleX = x;
        pointer.lastRippleY = y;
        pointer.lastRippleAt = now;
        spawnRipple(x, y, true);
        return;
      }

      const moved = Math.hypot(x - pointer.lastRippleX, y - pointer.lastRippleY);
      if (moved > 30 && now - pointer.lastRippleAt > 120) {
        pointer.lastRippleX = x;
        pointer.lastRippleY = y;
        pointer.lastRippleAt = now;
        spawnRipple(x, y, false);
      }
    };

    const handleMouseMove = (e) => {
      if (performance.now() - pointer.lastTouchAt < 450) return;
      activatePointer(e.clientX, e.clientY, false);
    };

    const handleMouseDown = (e) => {
      if (performance.now() - pointer.lastTouchAt < 450) return;
      activatePointer(e.clientX, e.clientY, true);
    };

    const handleMouseLeave = () => {
      pointer.lastActiveAt = performance.now() - 1200;
    };

    const handleTouchStart = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      pointer.lastTouchAt = performance.now();
      activatePointer(touch.clientX, touch.clientY, true);
    };

    const handleTouchMove = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      pointer.lastTouchAt = performance.now();
      activatePointer(touch.clientX, touch.clientY, false);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      const idleMs = performance.now() - pointer.lastActiveAt;
      if (idleMs > 1800) pointer.strength = Math.max(0, pointer.strength - 0.025);
      else if (idleMs > 900) pointer.strength = Math.max(0.35, pointer.strength - 0.012);

      drawLightShafts(ctx, width, height, time);
      drawPointerGlow(ctx, pointer, GLOW_RADIUS);

      for (const fish of fishes) {
        const alphaBoost = updateFishPhysics(fish, pointer, width, height, time);
        drawFish(ctx, fish, time, alphaBoost);
      }

      updateAndDrawRipples(ctx, ripples);
      updateAndDrawBurstBubbles(ctx, burstBubbles);
      updateAndDrawAmbientBubbles(ctx, bubbles, width, height, time, pointer);

      if (!reducedMotion) animationId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else if (!reducedMotion) {
        cancelAnimationFrame(animationId);
        animationId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', configureCanvasSize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', configureCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
