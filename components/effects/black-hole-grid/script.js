// Black Hole Grid: every grid point is pulled toward the hole (gravity, 1/d²)
// and pulled back home by a spring. Click sends a shockwave ring outward.
document.querySelectorAll(".warp").forEach((root) => {
  const canvas = root.querySelector(".warp-canvas");
  const ctx = canvas.getContext("2d");
  const CELL = 26; // grid spacing in px (smaller = finer grid, more CPU)
  const MASS = 5200; // strength of the pull; the "Heavier" button doubles it
  const SPRING = 0.045; // how hard a point wants to go home
  const DAMPING = 0.86; // 1 = bounces forever, lower = calmer
  const WAVE_SPEED = 9; // shockwave radius growth in px per frame
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let pts = [], cols = 0, rows = 0, w = 0, h = 0, mass = MASS, waves = [], frame = 0;
  const hole = { x: 0, y: 0, idle: true, lastMove: -1e9 };

  // 1. The grid: each point knows its home (hx, hy), where it is now and its velocity.
  function build() {
    cols = Math.ceil(w / CELL) + 1;
    rows = Math.ceil(h / CELL) + 1;
    pts = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) pts.push({ hx: c * CELL, hy: r * CELL, x: c * CELL, y: r * CELL, vx: 0, vy: 0 });
  }

  function step() {
    frame++;
    // When nobody touches it, the hole drifts on its own so the demo stays alive.
    if (hole.idle && !calm) {
      const k = frame * 0.012;
      hole.x = w / 2 + Math.sin(k * 1.3) * w * 0.28;
      hole.y = h / 2 + Math.sin(k * 2.1) * h * 0.26;
    }
    waves = waves.filter((wv) => (wv.r += WAVE_SPEED) < Math.hypot(w, h));

    for (const p of pts) {
      // 2. Gravity: force grows as 1/d² near the hole (softened so it never explodes).
      const dx = hole.x - p.x, dy = hole.y - p.y;
      const d2 = dx * dx + dy * dy, d = Math.sqrt(d2) + 0.01;
      const pull = Math.min(3, mass / (d2 + 1600));
      p.vx += (dx / d) * pull;
      p.vy += (dy / d) * pull;

      // 3. Spring home: the further it is stretched, the harder it is pulled back.
      p.vx += (p.hx - p.x) * SPRING;
      p.vy += (p.hy - p.y) * SPRING;

      // 4. Shockwave: points on the moving ring get kicked outward.
      for (const wv of waves) {
        const ex = p.hx - wv.x, ey = p.hy - wv.y, e = Math.hypot(ex, ey) + 0.01;
        const near = 1 - Math.abs(e - wv.r) / 40; // 1 on the ring, 0 at 40px away
        if (near > 0) {
          p.vx += (ex / e) * 4 * near;
          p.vy += (ey / e) * 4 * near;
        }
      }
      p.vx *= DAMPING;
      p.vy *= DAMPING;
      p.x += p.vx;
      p.y += p.vy;
    }
  }

  function draw() {
    const css = getComputedStyle(root);
    const calmColor = css.getPropertyValue("--warp-calm").trim() || "#818cf8";
    const hotColor = css.getPropertyValue("--warp-hot").trim() || "#f472b6";
    const ringColor = css.getPropertyValue("--warp-ring").trim() || "#f472b6";
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1.3;
    // Lines are batched in 4 brightness buckets by how far their start point was pulled.
    const buckets = [[], [], [], []];
    const pull = (p) => Math.min(3, Math.floor(Math.hypot(p.x - p.hx, p.y - p.hy) / 10));
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const p = pts[r * cols + c];
        if (c < cols - 1) buckets[pull(p)].push(p, pts[r * cols + c + 1]);
        if (r < rows - 1) buckets[pull(p)].push(p, pts[(r + 1) * cols + c]);
      }
    buckets.forEach((list, i) => {
      ctx.globalAlpha = [0.28, 0.55, 0.8, 1][i];
      ctx.strokeStyle = i < 2 ? calmColor : hotColor;
      ctx.beginPath();
      for (let j = 0; j < list.length; j += 2) {
        ctx.moveTo(list[j].x, list[j].y);
        ctx.lineTo(list[j + 1].x, list[j + 1].y);
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // The hole: a black disc inside a glowing ring.
    const R = 22 * Math.sqrt(mass / MASS);
    const g = ctx.createRadialGradient(hole.x, hole.y, R * 0.3, hole.x, hole.y, R * 2.6);
    g.addColorStop(0, "#000");
    g.addColorStop(0.4, "#000");
    g.addColorStop(0.5, ringColor);
    g.addColorStop(0.68, calmColor + "55");
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(hole.x, hole.y, R * 2.6, 0, Math.PI * 2);
    ctx.fill();

    for (const wv of waves) {
      ctx.globalAlpha = Math.max(0, 1 - wv.r / (w * 0.9));
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function loop() {
    step();
    draw();
    requestAnimationFrame(loop);
  }

  // Reduced motion: no loop, the warped grid is solved to rest and drawn once per action.
  function still() {
    waves = [];
    for (let i = 0; i < 200; i++) step();
    draw();
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    hole.x = w / 2;
    hole.y = h / 2;
    build();
    if (calm) still();
  }

  const shockwave = () => {
    waves.push({ x: hole.x, y: hole.y, r: 0 });
    if (calm) still();
  };
  function moveHole(x, y) {
    hole.x = Math.max(0, Math.min(w, x));
    hole.y = Math.max(0, Math.min(h, y));
    hole.idle = false;
    if (calm) still();
  }

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    moveHole(e.clientX - r.left, e.clientY - r.top);
  });
  canvas.addEventListener("pointerdown", (e) => {
    const r = canvas.getBoundingClientRect();
    moveHole(e.clientX - r.left, e.clientY - r.top);
    shockwave();
  });
  canvas.addEventListener("pointerleave", () => (hole.idle = true));

  // Keyboard: arrows move the hole, Enter or Space sends a shockwave.
  canvas.addEventListener("keydown", (e) => {
    const s = e.shiftKey ? 60 : 20;
    const moves = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] };
    if (moves[e.key]) moveHole(hole.x + moves[e.key][0], hole.y + moves[e.key][1]);
    else if (e.key === "Enter" || e.key === " ") shockwave();
    else return;
    e.preventDefault();
  });
  canvas.addEventListener("blur", () => (hole.idle = true));

  root.querySelector('[data-action="wave"]').addEventListener("click", shockwave);
  const heavier = root.querySelector('[data-action="mass"]');
  heavier.addEventListener("click", () => {
    mass = mass === MASS ? MASS * 2.2 : MASS;
    heavier.textContent = mass === MASS ? "Heavier" : "Lighter";
    if (calm) still();
  });

  new ResizeObserver(resize).observe(canvas);
  if (!calm) requestAnimationFrame(loop);
});
