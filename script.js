const canvas = document.querySelector("#project-canvas");
const ctx = canvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const colors = ["#00a6c8", "#2fbf71", "#ff6b4a", "#6c63ff", "#111827"];
const nodes = Array.from({ length: 28 }, (_, index) => ({
  x: Math.random(),
  y: Math.random(),
  radius: index % 6 === 0 ? 5 : 3,
  color: colors[index % colors.length],
  drift: 0.002 + Math.random() * 0.003,
  phase: Math.random() * Math.PI * 2,
}));

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function draw(time = 0) {
  const rect = canvas.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;

  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1;

  const points = nodes.map((node) => {
    const wave = reducedMotion ? 0 : Math.sin(time * node.drift + node.phase) * 10;
    return {
      ...node,
      px: node.x * width + wave,
      py: node.y * height + Math.cos(time * node.drift + node.phase) * 8,
    };
  });

  for (let i = 0; i < points.length; i += 1) {
    for (let j = i + 1; j < points.length; j += 1) {
      const a = points[i];
      const b = points[j];
      const distance = Math.hypot(a.px - b.px, a.py - b.py);

      if (distance < 130) {
        ctx.strokeStyle = `rgba(17, 24, 39, ${0.14 - distance / 1100})`;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();
      }
    }
  }

  points.forEach((node) => {
    ctx.fillStyle = node.color;
    ctx.beginPath();
    ctx.arc(node.px, node.py, node.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  if (!reducedMotion) {
    requestAnimationFrame(draw);
  }
}

resizeCanvas();
draw();

window.addEventListener("resize", () => {
  resizeCanvas();
  draw();
});
