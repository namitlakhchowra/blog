// Draw a layered surface for each chapter using its own palette and wave shape.
const palettes = [
  ['#122d37', '#297574', '#a3f2b9', '#d8e68e'],
  ['#271e37', '#754766', '#f1ae91', '#ffd389'],
  ['#102a42', '#24567d', '#80dce2', '#cdebc0'],
  ['#30213b', '#624176', '#d69ed8', '#ffd5b6'],
  ['#1d2e2a', '#326556', '#93d79e', '#e2edaf']
];

function drawCover(canvas) {
  const chapter = Number(canvas.dataset.cover);
  const [base, middle, ridge, glow] = palettes[chapter];
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale, scale);
  const sky = ctx.createLinearGradient(0, 0, width * .65, height);
  sky.addColorStop(0, base);
  sky.addColorStop(1, middle);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  const sunX = width * (.68 + .07 * Math.sin(chapter));
  const sunY = height * .26;
  const halo = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, height * .49);
  halo.addColorStop(0, glow + '80');
  halo.addColorStop(1, glow + '00');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, height * .075, 0, 2 * Math.PI);
  ctx.fill();
  const surface = ctx.createLinearGradient(0, height * .2, 0, height);
  surface.addColorStop(0, middle);
  surface.addColorStop(1, base);
  for (let row = 0; row < 68; row++) {
    const depth = row / 56;
    ctx.beginPath();
    for (let x = 0; x <= width + 4; x += 4) {
      const t = x / width;
      const wave = .14 * Math.sin(t * 6.8 + chapter + depth * 3.6)
        + .09 * Math.cos(t * 12 - depth * 3 + chapter * .5);
      const y = height * (.43 + depth * .69 + wave);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = ridge;
    ctx.globalAlpha = .72;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineTo(width + 4, height * 1.6);
    ctx.lineTo(0, height * 1.6);
    ctx.fillStyle = surface;
    ctx.fill();
  }
}

const observer = new ResizeObserver(entries => {
  for (const entry of entries) drawCover(entry.target);
});
document.querySelectorAll('canvas[data-cover]').forEach(canvas => observer.observe(canvas));
