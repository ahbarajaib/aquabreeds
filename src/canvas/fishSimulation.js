import { drawCPD, drawGuppy, drawMolly } from './fishSprites';

export const INTERACT_RADIUS = 165;

function normalizeAngle(angle) {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function createInitialFish(width, height) {
  const isMobile = width < 640;
  const fishCount = isMobile ? 8 : 12;
  const scaleFactor = isMobile ? 0.78 : 1;
  const speciesCycle = ['molly', 'guppy', 'cpd'];

  return Array.from({ length: fishCount }, (_, idx) => {
    const species = speciesCycle[idx % speciesCycle.length];
    const dir = idx % 2 === 0 ? 1 : -1;
    const baseAngle = dir === 1 ? 0 : Math.PI;
    const angle = normalizeAngle(baseAngle + (Math.random() - 0.5) * 0.24);
    const scale =
      (species === 'molly'
        ? 0.62 + Math.random() * 0.2
        : species === 'guppy'
          ? 0.66 + Math.random() * 0.22
          : 0.78 + Math.random() * 0.24) * scaleFactor;

    return {
      species,
      variant: idx % 2,
      x: Math.random() * width,
      y: height * (0.12 + Math.random() * 0.74),
      angle,
      speed: 0.52 + Math.random() * 0.55,
      baseSpeed: 0.52 + Math.random() * 0.55,
      visualFacing: dir,
      turnBias: idx % 2 === 0 ? 1 : -1,
      scale,
      phase: Math.random() * Math.PI * 2,
      wagSpeed: species === 'cpd' ? 0.009 : 0.006,
      alpha: (isMobile ? 0.3 : 0.42) + Math.random() * 0.14,
    };
  });
}

export function createInitialBubbles(width, height) {
  const bubbleCount = Math.min(40, Math.max(18, Math.floor(width / 42)));
  return Array.from({ length: bubbleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 1.1 + Math.random() * 2.8,
    speed: 0.25 + Math.random() * 0.55,
    swayAmp: 0.3 + Math.random() * 0.6,
    swayPhase: Math.random() * Math.PI * 2,
    alpha: 0.16 + Math.random() * 0.3,
  }));
}

export function updateFishPhysics(fish, pointer, width, height, time) {
  let alphaBoost = 0;
  let targetSpeed = fish.baseSpeed;
  let isTurning = false;

  if (pointer.strength > 0.03) {
    const dx = pointer.x - fish.x;
    const dy = pointer.y - fish.y;
    const dist = Math.hypot(dx, dy);

    if (dist < INTERACT_RADIUS && dist > 38) {
      const proximity = 1 - dist / INTERACT_RADIUS;
      alphaBoost = proximity * 0.24 * pointer.strength;
      isTurning = true;

      const targetAngle = Math.atan2(dy, dx);
      let diff = normalizeAngle(targetAngle - fish.angle);

      // If pointer is nearly directly behind, pick a consistent graceful arc
      if (Math.abs(diff) > Math.PI - 0.18) {
        diff = fish.turnBias * (Math.PI - 0.18);
      }

      const maxTurn = (0.022 + proximity * 0.022) * pointer.strength;
      const clampedTurn = Math.max(-maxTurn, Math.min(maxTurn, diff * 0.14));
      fish.angle = normalizeAngle(fish.angle + clampedTurn);

      // Slightly slow down mid-turn, just like a real fish banking
      const sharpTurnFactor = Math.min(1, Math.abs(diff) / 1.5);
      targetSpeed = fish.baseSpeed * (1 - sharpTurnFactor * 0.28 + proximity * 0.22);
    } else if (dist <= 38) {
      alphaBoost = 0.24 * pointer.strength;
      targetSpeed = fish.baseSpeed * 0.72;
    }
  }

  // Gentle vertical edge steering so fish curve away from top/bottom smoothly
  if (fish.y < 68 && Math.sin(fish.angle) < 0.25) {
    const pushDown = Math.sin(fish.angle) < 0 ? 0.022 : 0.01;
    fish.angle = normalizeAngle(fish.angle + (Math.cos(fish.angle) >= 0 ? pushDown : -pushDown));
  } else if (fish.y > height - 78 && Math.sin(fish.angle) > -0.25) {
    const pushUp = Math.sin(fish.angle) > 0 ? 0.022 : 0.01;
    fish.angle = normalizeAngle(fish.angle + (Math.cos(fish.angle) >= 0 ? -pushUp : pushUp));
  } else if (!isTurning) {
    // Gentle organic cruise undulation
    fish.angle = normalizeAngle(
      fish.angle + Math.sin(time * 0.0011 + fish.phase) * 0.0022
    );
  }

  fish.speed += (targetSpeed - fish.speed) * 0.05;
  fish.x += Math.cos(fish.angle) * fish.speed;
  fish.y += Math.sin(fish.angle) * fish.speed;

  // Smooth horizontal profile transition (no instant 180° flip)
  const targetFacing = Math.tanh(Math.cos(fish.angle) * 3.4);
  fish.visualFacing += (targetFacing - fish.visualFacing) * 0.12;

  if (fish.x > width + 80) fish.x = -80;
  if (fish.x < -80) fish.x = width + 80;

  return alphaBoost;
}

export function drawFish(ctx, fish, time, alphaBoost) {
  const tilt = Math.sin(fish.angle) * 0.42 * Math.abs(fish.visualFacing);
  const tailWag = Math.sin(time * fish.wagSpeed + fish.phase);

  ctx.save();
  ctx.translate(fish.x, fish.y);
  ctx.scale(fish.visualFacing * fish.scale, fish.scale);
  ctx.rotate(tilt);
  ctx.globalAlpha = Math.min(0.88, fish.alpha + alphaBoost);

  if (fish.species === 'molly') drawMolly(ctx, tailWag);
  else if (fish.species === 'guppy') drawGuppy(ctx, tailWag, fish.variant);
  else drawCPD(ctx, tailWag);

  ctx.restore();
}
