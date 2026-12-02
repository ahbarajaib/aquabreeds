/**
 * Lightweight canvas rendering helpers for underwater caustic rays,
 * localized pointer glow, tap ripples, and oxygen micro-bubbles.
 */

export function drawLightShafts(ctx, width, height, time) {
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
}

export function drawPointerGlow(ctx, pointer, glowRadius) {
  if (pointer.strength <= 0.02) return;

  const glow = ctx.createRadialGradient(
    pointer.x,
    pointer.y,
    4,
    pointer.x,
    pointer.y,
    glowRadius
  );
  glow.addColorStop(0, `rgba(110, 231, 183, ${0.14 * pointer.strength})`);
  glow.addColorStop(0.55, `rgba(45, 212, 191, ${0.055 * pointer.strength})`);
  glow.addColorStop(1, 'rgba(4, 16, 14, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(pointer.x, pointer.y, glowRadius, 0, Math.PI * 2);
  ctx.fill();
}

export function updateAndDrawRipples(ctx, ripples) {
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += rp.speed;
    const progress = rp.r / rp.maxR;
    const currentAlpha = rp.alpha * (1 - progress);

    if (progress >= 1 || currentAlpha <= 0.01) {
      ripples.splice(i, 1);
      continue;
    }

    ctx.beginPath();
    ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(167, 243, 208, ${currentAlpha})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
}

export function updateAndDrawBurstBubbles(ctx, burstBubbles) {
  for (let i = burstBubbles.length - 1; i >= 0; i--) {
    const mb = burstBubbles[i];
    mb.x += mb.vx;
    mb.y += mb.vy;
    mb.alpha -= 0.009;

    if (mb.alpha <= 0.02) {
      burstBubbles.splice(i, 1);
      continue;
    }

    ctx.beginPath();
    ctx.arc(mb.x, mb.y, mb.r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(209, 250, 229, ${mb.alpha})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();
  }
}

export function updateAndDrawAmbientBubbles(ctx, bubbles, width, height, time, pointer) {
  for (const b of bubbles) {
    b.y -= b.speed;
    b.x += Math.sin(time * 0.002 + b.swayPhase) * b.swayAmp * 0.35;

    let bubbleAlpha = b.alpha;
    if (pointer.strength > 0.03) {
      const dx = b.x - pointer.x;
      const dy = b.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 105 && dist > 1) {
        const push = (1 - dist / 105) * 0.45 * pointer.strength;
        b.x += (dx / dist) * push;
        b.y += (dy / dist) * push * 0.5;
        bubbleAlpha = Math.min(0.65, b.alpha + (1 - dist / 105) * 0.2);
      }
    }

    if (b.y < -12) {
      b.y = height + 12;
      b.x = Math.random() * width;
    }

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(167, 243, 208, ${bubbleAlpha})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(236, 253, 245, ${bubbleAlpha * 1.2})`;
    ctx.fill();
  }
}
