// Holographic Card: the pointer position becomes CSS variables. Two of them
// tilt the card in 3D, two of them move the foil and the glare across it.
document.querySelectorAll(".holo").forEach((card) => {
  const MAX = 16; // max tilt in degrees
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const target = { x: 0.5, y: 0.5, o: 0 }; // where we want to be (0-1)
  const now = { x: 0.5, y: 0.5, o: 0 }; // where we are, eased toward target
  let running = false;

  function aim(x, y, o = 1) {
    target.x = Math.min(1, Math.max(0, x));
    target.y = Math.min(1, Math.max(0, y));
    target.o = o;
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  function tick() {
    const k = calm ? 1 : 0.12; // easing: a spring-like follow
    for (const key in now) now[key] += (target[key] - now[key]) * k;
    const s = card.style;
    s.setProperty("--rx", `${(0.5 - now.y) * MAX * 2}deg`);
    s.setProperty("--ry", `${(now.x - 0.5) * MAX * 2}deg`);
    s.setProperty("--px", `${now.x * 100}%`);
    s.setProperty("--py", `${now.y * 100}%`);
    s.setProperty("--o", now.o.toFixed(3));
    const settled = Object.keys(now).every((key) => Math.abs(target[key] - now[key]) < 0.001);
    if (settled) running = false;
    else requestAnimationFrame(tick);
  }

  // 1. Pointer (mouse, pen or finger) → 0-1 position on the card
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    aim((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  });
  card.addEventListener("pointerleave", () => aim(0.5, 0.5, 0));

  // 2. Keyboard: arrow keys tilt, Escape resets
  card.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: [-0.25, 0], ArrowRight: [0.25, 0], ArrowUp: [0, -0.25], ArrowDown: [0, 0.25] }[e.key];
    if (step) { e.preventDefault(); aim(target.x + step[0], target.y + step[1]); }
    if (e.key === "Escape") aim(0.5, 0.5, 0);
  });
  card.addEventListener("blur", () => aim(0.5, 0.5, 0));

  // 3. Phones: the gyroscope tilts the card (iOS asks for permission first)
  const gyroBtn = document.querySelector(".holo-gyro");
  if (gyroBtn && "DeviceOrientationEvent" in window && matchMedia("(pointer: coarse)").matches) {
    gyroBtn.hidden = false;
    gyroBtn.addEventListener("click", async () => {
      if (typeof DeviceOrientationEvent.requestPermission === "function") {
        if ((await DeviceOrientationEvent.requestPermission()) !== "granted") return;
      }
      addEventListener("deviceorientation", (e) => {
        // gamma: left/right -45..45, beta: front/back, ~45 when held normally
        aim(0.5 + (e.gamma || 0) / 60, 0.5 + ((e.beta || 45) - 45) / 60);
      });
      gyroBtn.hidden = true;
    });
  }
});
