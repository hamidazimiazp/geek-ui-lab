// Particle Text: the text is drawn on a canvas, its pixels are read back,
// and every filled pixel becomes a dot that springs home and runs from the pointer.
document.querySelectorAll(".particle-text").forEach((root) => {
  const canvas = root.querySelector(".pt-canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const GAP = 5; // distance between dots in CSS px (smaller = more dots)
  const RADIUS = 70; // how close the pointer has to be to push dots
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dots = [], word = "GEEK", w = 0, h = 0, dpr = 1;
  const mouse = { x: -1e4, y: -1e4 };

  function setText(text) {
    word = text;
    canvas.setAttribute("aria-label", text);
    const style = getComputedStyle(root);
    const font = style.fontFamily;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = `900 ${h * 0.62}px ${font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2);
    const px = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const homes = [];
    for (let y = 0; y < h; y += GAP)
      for (let x = 0; x < w; x += GAP) {
        const i = (Math.round(y * dpr) * canvas.width + Math.round(x * dpr)) * 4;
        if (px[i + 3] > 128) homes.push({ x, y });
      }
    // reuse the dots we already have so they fly to their new home
    dots = homes.map((home, i) => {
      const d = dots[i % Math.max(dots.length, 1)] || { x: Math.random() * w, y: Math.random() * h };
      return { x: d.x, y: d.y, vx: 0, vy: 0, hx: home.x, hy: home.y };
    });
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, style.getPropertyValue("--pt-from").trim() || "#f472b6");
    grad.addColorStop(1, style.getPropertyValue("--pt-to").trim() || "#818cf8");
    ctx.fillStyle = grad;
    if (calm) dots.forEach((d) => ((d.x = d.hx), (d.y = d.hy)));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      const dx = d.x - mouse.x, dy = d.y - mouse.y;
      const r = Math.hypot(dx, dy) || 1;
      if (r < RADIUS && !calm) {
        const force = (1 - r / RADIUS) * 8;
        d.vx += (dx / r) * force;
        d.vy += (dy / r) * force;
      }
      d.vx = (d.vx + (d.hx - d.x) * 0.05) * 0.85; // spring home + friction
      d.vy = (d.vy + (d.hy - d.y) * 0.05) * 0.85;
      d.x += d.vx;
      d.y += d.vy;
      ctx.fillRect(d.x - 1.5, d.y - 1.5, 3, 3);
    }
    requestAnimationFrame(tick);
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    setText(word);
  }

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  canvas.addEventListener("pointerleave", () => (mouse.x = mouse.y = -1e4));

  root.querySelectorAll(".pt-words button").forEach((btn) =>
    btn.addEventListener("click", () => {
      root.querySelectorAll(".pt-words button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
      setText(btn.textContent);
    })
  );

  new ResizeObserver(resize).observe(canvas);
  document.fonts.ready.then(resize);
  tick();
});
