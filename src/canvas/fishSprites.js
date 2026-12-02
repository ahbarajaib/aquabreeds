/**
 * Canvas 2D species sprites adapted from the tank SVG:
 * Platinum Balloon Molly, Fancy Guppy (with horizontal tail foreshortening),
 * and Celestial Pearl Danio.
 */

export function drawMolly(ctx, tailWag) {
  // Tail fin
  ctx.save();
  ctx.translate(-26, 0);
  ctx.rotate(tailWag * 0.25);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-18, -14, -28, -16, -26, 0);
  ctx.bezierCurveTo(-28, 16, -18, 14, 0, 0);
  ctx.fillStyle = '#DCE2E7';
  ctx.strokeStyle = '#9FAAB2';
  ctx.lineWidth = 1;
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Dorsal fin
  ctx.beginPath();
  ctx.moveTo(-8, -19);
  ctx.bezierCurveTo(-2, -36, 14, -33, 18, -17);
  ctx.closePath();
  ctx.fillStyle = '#E3E8EC';
  ctx.strokeStyle = '#9FAAB2';
  ctx.lineWidth = 1;
  ctx.fill();
  ctx.stroke();

  // Plump balloon body
  ctx.beginPath();
  ctx.ellipse(0, 2, 33, 23, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#EDF0F2';
  ctx.strokeStyle = '#9FAAB2';
  ctx.lineWidth = 1;
  ctx.fill();
  ctx.stroke();

  // Pearly belly highlight
  ctx.save();
  ctx.globalAlpha *= 0.88;
  ctx.beginPath();
  ctx.ellipse(3, 11, 25, 13, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FAFBFC';
  ctx.fill();
  ctx.restore();

  // Ventral & pectoral fins
  ctx.beginPath();
  ctx.moveTo(6, 21);
  ctx.bezierCurveTo(10, 30, 20, 28, 18, 19);
  ctx.closePath();
  ctx.fillStyle = '#DCE2E7';
  ctx.strokeStyle = '#9FAAB2';
  ctx.lineWidth = 1;
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-4, 4);
  ctx.bezierCurveTo(-12, 10, -6, 16, 3, 11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gill curve
  ctx.beginPath();
  ctx.moveTo(17, -9);
  ctx.bezierCurveTo(21, -2, 21, 8, 17, 15);
  ctx.strokeStyle = '#AEB8BF';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Eye
  ctx.beginPath();
  ctx.arc(23, -4, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#9FAAB2';
  ctx.lineWidth = 0.8;
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(24, -4, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = '#1C1F22';
  ctx.fill();
}

export function drawGuppy(ctx, tailWag, variant) {
  const tailColor = variant === 0 ? '#E0407B' : '#EC4899';
  const tailStroke = variant === 0 ? '#F472B6' : '#F9A8D4';
  const bodyAccent = variant === 0 ? '#3FA7D6' : '#38BDF8';

  // Flowing fan tail (horizontal side-to-side foreshortening, zero vertical bobbing)
  const tailScaleX = 0.76 + 0.24 * (1 - Math.abs(tailWag));
  const tailShearX = tailWag * 0.09;

  ctx.save();
  ctx.translate(-16, 1);
  ctx.transform(tailScaleX, 0, tailShearX, 1, 0, 0);
  ctx.beginPath();
  ctx.moveTo(0, -1);
  ctx.bezierCurveTo(-18, -27, -44, -35, -52, -9);
  ctx.bezierCurveTo(-54, 5, -42, 25, 0, 2);
  ctx.closePath();
  ctx.fillStyle = tailColor;
  ctx.strokeStyle = tailStroke;
  ctx.lineWidth = 0.9;
  ctx.fill();
  ctx.stroke();

  // Tail rays & iridescent spots
  ctx.beginPath();
  ctx.moveTo(-14, -3);
  ctx.lineTo(-46, -13);
  ctx.moveTo(-14, -1);
  ctx.lineTo(-48, 1);
  ctx.moveTo(-14, 1);
  ctx.lineTo(-42, 13);
  ctx.strokeStyle = '#FBCFE8';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(-32, -7, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(-40, 3, 2.4, 0, Math.PI * 2);
  ctx.fillStyle = '#F9C74F';
  ctx.fill();
  ctx.restore();

  // Dorsal fin
  ctx.beginPath();
  ctx.moveTo(-4, -7);
  ctx.bezierCurveTo(-10, -22, -22, -26, -30, -22);
  ctx.bezierCurveTo(-22, -14, -16, -8, -10, -6);
  ctx.closePath();
  ctx.fillStyle = bodyAccent;
  ctx.strokeStyle = '#7DD3FC';
  ctx.lineWidth = 0.8;
  ctx.fill();
  ctx.stroke();

  // Slender amber-gold body
  ctx.beginPath();
  ctx.ellipse(2, 0, 21, 8.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#F6A83B';
  ctx.strokeStyle = '#C47E1E';
  ctx.lineWidth = 0.8;
  ctx.fill();
  ctx.stroke();

  // Blue mid-body shimmer
  ctx.save();
  ctx.globalAlpha *= 0.9;
  ctx.beginPath();
  ctx.ellipse(-8, 0, 11, 7.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = bodyAccent;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha *= 0.75;
  ctx.beginPath();
  ctx.ellipse(6, 3, 12, 3.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFD58A';
  ctx.fill();
  ctx.restore();

  // Pectoral fin
  ctx.beginPath();
  ctx.moveTo(-2, 4);
  ctx.bezierCurveTo(-8, 10, -2, 12, 2, 8);
  ctx.closePath();
  ctx.fillStyle = '#F6A83B';
  ctx.fill();

  // Eye
  ctx.beginPath();
  ctx.arc(14, -2, 2.8, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(14.6, -2, 1.7, 0, Math.PI * 2);
  ctx.fillStyle = '#1C1F22';
  ctx.fill();
}

export function drawCPD(ctx, tailWag) {
  // Forked orange-red tail fin
  ctx.save();
  ctx.translate(-22, 0);
  ctx.rotate(tailWag * 0.32);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-13, -9);
  ctx.lineTo(-9, 0);
  ctx.lineTo(-13, 9);
  ctx.closePath();
  ctx.fillStyle = '#F0643B';
  ctx.strokeStyle = '#FB923C';
  ctx.lineWidth = 0.7;
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Dorsal & anal orange-red fins
  ctx.beginPath();
  ctx.moveTo(-9, -7);
  ctx.lineTo(-2, -15);
  ctx.lineTo(7, -7);
  ctx.closePath();
  ctx.fillStyle = '#F0643B';
  ctx.strokeStyle = '#FB923C';
  ctx.lineWidth = 0.7;
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-7, 7);
  ctx.lineTo(2, 15);
  ctx.lineTo(11, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Deep slate-blue body
  ctx.beginPath();
  ctx.ellipse(0, 0, 24, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#335573';
  ctx.strokeStyle = '#648BAE';
  ctx.lineWidth = 0.9;
  ctx.fill();
  ctx.stroke();

  // Back highlight
  ctx.save();
  ctx.globalAlpha *= 0.75;
  ctx.beginPath();
  ctx.ellipse(-3, -3, 17, 2.6, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#4B789E';
  ctx.fill();
  ctx.restore();

  // Galaxy pearl spots
  const spots = [
    [-16, -2, 1.4],
    [-10, 2, 1.5],
    [-5, -3, 1.4],
    [1, 1, 1.6],
    [6, -3, 1.4],
    [9, 3, 1.4],
    [-13, 4, 1.2],
    [-1, -5, 1.1],
  ];
  ctx.fillStyle = '#F8E7B0';
  for (const [sx, sy, sr] of spots) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gold-ringed eye
  ctx.beginPath();
  ctx.arc(17, -2, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = '#EAB308';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(17.4, -2, 1.6, 0, Math.PI * 2);
  ctx.fillStyle = '#1B1B1B';
  ctx.fill();
}
