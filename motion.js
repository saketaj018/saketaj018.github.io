const clock = document.querySelector("#clock");
const india = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
function tick() {
  clock.textContent = india.format(new Date()) + " IST";
}
tick();
setInterval(tick, 1000);
const filters = document.querySelectorAll("[data-filter]");
filters.forEach(
  (b) =>
    (b.onclick = () => {
      filters.forEach((t) => t.setAttribute("aria-pressed", t === b));
      document
        .querySelectorAll("article")
        .forEach(
          (c) =>
            (c.hidden =
              b.dataset.filter !== "All" &&
              !c.dataset.tags.split(" ").includes(b.dataset.filter)),
        );
    }),
);
document
  .querySelectorAll("[data-open]")
  .forEach(
    (b) =>
      (b.onclick = () => document.getElementById(b.dataset.open).showModal()),
  );
document.querySelectorAll("dialog").forEach(
  (d) =>
    (d.onclick = (e) => {
      if (e.target === d) {
        const rect = d.getBoundingClientRect();
        if (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        )
          d.close();
      }
    }),
);

// Sweep a ribbed tube around a trefoil curve. Sort the cross-sections by depth
// so the three crossings stay visible even in browsers without WebGL.
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const { sin, cos, PI, hypot } = Math;
const count = 380;
const rings = Array.from({ length: count }, (_, i) => {
  const t = (2 * PI * i) / count;
  return [
    sin(t) + 2 * sin(2 * t),
    cos(t) - 2 * cos(2 * t),
    -1.15 * sin(3 * t),
    i,
  ];
});
const stars = Array.from({ length: 130 }, (_, i) => [
  450 + sin(i * 129.3) * (280 + 105 * sin(i * 12)),
  450 + cos(i * 129.3) * (280 + 115 * cos(i * 8)),
  i,
]);
function draw(angle, tilt, time) {
  ctx.clearRect(0, 0, 900, 900);
  const ca = cos(angle),
    sa = sin(angle),
    ct = cos(tilt),
    st = sin(tilt);
  const points = rings.map(([x, y, z, i]) => {
    const yy = y * ct - z * st;
    return [
      450 + (x * ca - yy * sa) * 108,
      440 + (x * sa + yy * ca) * 108,
      z * ct + y * st,
      i,
    ];
  });
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#45608c47";
  for (const rad of [345, 395]) {
    ctx.beginPath();
    ctx.arc(450, 440, rad, 0, 2 * PI);
    ctx.stroke();
  }
  for (const [x, y, i] of stars) {
    ctx.fillStyle = "rgba(135,214,255," + (0.45 + 0.35 * sin(i + time)) + ")";
    ctx.fillRect(x, y, i % 11 ? 1.6 : 4, i % 11 ? 1.6 : 4);
  }
  const order = points.slice().sort((a, b) => a[2] - b[2]);
  for (const [x, y, z, i] of order) {
    const prev = points[(i + count - 1) % count],
      next = points[(i + 1) % count];
    const dx = next[0] - prev[0],
      dy = next[1] - prev[1],
      dz = (next[2] - prev[2]) * 108;
    const radius = 73 + z * 5 + 5 * cos((i * 6 * PI) / count + time * 0.38);
    const short = (radius * Math.abs(dz)) / hypot(dx, dy, dz) + 2.6;
    const hue =
      193 +
      35 * sin((i * 4 * PI) / count + 0.5) +
      15 * cos((i * 2 * PI) / count);
    const power = Math.min(1, Math.max(0.15, 0.64 + z * 0.22));
    const shine = 10 * sin((i * 2 * PI) / count + time * 0.6);
    const grad = ctx.createLinearGradient(
      x - radius * 0.64,
      y - radius * 0.77,
      x + radius * 0.64,
      y + radius * 0.77,
    );
    const tone = (offset, l) =>
      "hsl(" + (hue + offset) + " 94% " + Math.min(96, l * power) + "%)";
    grad.addColorStop(0, tone(-12, 90));
    grad.addColorStop(0.17, tone(-5, 68 + shine));
    grad.addColorStop(0.45, tone(7, 37));
    grad.addColorStop(0.76, tone(25, 21));
    grad.addColorStop(1, tone(34, 69));
    ctx.beginPath();
    ctx.ellipse(x, y, radius, short, Math.atan2(dy, dx) + PI / 2, 0, PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "rgba(2,10,30,.68)";
    ctx.lineWidth = 1.9;
    ctx.stroke();
  }
}
const pause = document.querySelector("#pause");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let running = !reduced.matches,
  drag = null,
  angle = -0.32,
  tilt = 0.27,
  t = 0,
  visible = true,
  last = 0,
  frame = 0;
function paint() {
  draw(angle + 0.18 * sin(t * 0.32), tilt + 0.15 * sin(t * 0.46), t);
}
function update(now) {
  frame = 0;
  if (!visible || !running || drag) return;
  if (now - last > 38) {
    t += Math.min(0.08, (now - last) / 1000);
    last = now;
    paint();
  }
  frame = requestAnimationFrame(update);
}
function start() {
  pause.textContent = running ? "Ⅱ Pause" : "▷ Play";
  if (running && visible && !frame) frame = requestAnimationFrame(update);
}
pause.onclick = () => {
  running = !running;
  start();
};
reduced.onchange = (e) => {
  running = !e.matches;
  start();
};
canvas.onpointerdown = (e) => {
  drag = [e.clientX, e.clientY, angle, tilt];
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (!drag) return;
  angle = drag[2] + (e.clientX - drag[0]) * 0.009;
  tilt = drag[3] + (e.clientY - drag[1]) * 0.007;
  paint();
};
canvas.onlostpointercapture = () => {
  drag = null;
  start();
};
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  start();
}).observe(canvas);
paint();
start();
