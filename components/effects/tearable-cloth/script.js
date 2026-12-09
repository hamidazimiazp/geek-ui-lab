// Tearable Cloth: a grid of points joined by sticks, simulated with Verlet integration.
// Drag pulls the cloth, a fast swipe (or Shift + drag) cuts every stick it crosses.
document.querySelectorAll(".cloth").forEach((root) => {
  const canvas = root.querySelector(".cloth-canvas");
  const ctx = canvas.getContext("2d");
  const COLS = 32; // points across (more = finer cloth, more CPU)
  const ROWS = 30; // points down
  const GRAVITY = 0.3; // px per frame², pulls every free point down
  const ITERATIONS = 8; // stick-solving passes per frame (more = stiffer cloth)
  const TEAR_AT = 6; // a stick breaks when stretched to this many times its length
  const FAST_SWIPE = 40; // pointer speed (px per frame) that starts cutting
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let points = [], sticks = [], gap = 0, w = 0, h = 0;
  const pointer = { x: 0, y: 0, px: 0, py: 0, down: false, cut: false };

  // 1. Build the grid: every point remembers where it is and where it was last frame.
  function build() {
    gap = Math.min((w * 0.86) / (COLS - 1), (h * 0.7) / (ROWS - 1));
    const left = (w - gap * (COLS - 1)) / 2, top = h * 0.08;
    points = [];
    sticks = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        const x = left + c * gap, y = top + r * gap;
        const pinned = r === 0 && (c % 3 === 0 || c === COLS - 1); // hang it from a few pins
        points.push({ x, y, px: x, py: y, pinned, row: r });
      }
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        if (c < COLS - 1) sticks.push([points[i], points[i + 1]]); // to the right
        if (r < ROWS - 1) sticks.push([points[i], points[i + COLS]]); // down
      }
  }

  // Distance from point (x, y) to the segment a-b: used to find sticks under the swipe.
  function distToSegment(x, y, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(x - ax - t * dx, y - ay - t * dy);
  }

  function cutAlong(ax, ay, bx, by) {
    sticks = sticks.filter(([a, b]) => distToSegment((a.x + b.x) / 2, (a.y + b.y) / 2, ax, ay, bx, by) > gap * 0.6);
  }

  function tick() {
    const vx = pointer.x - pointer.px, vy = pointer.y - pointer.py;

    // 2. Verlet step: velocity is simply (now - before). Add gravity, keep a little friction.
    for (const p of points) {
      if (p.pinned) continue;
      const velX = (p.x - p.px) * 0.99, velY = (p.y - p.py) * 0.99;
      p.px = p.x;
      p.py = p.y;
      p.x += velX;
      p.y += velY + GRAVITY;
    }

    // 3. Dragging: points near the pointer get the pointer's motion as velocity.
    if (pointer.down && !pointer.cut)
      for (const p of points)
        if (!p.pinned && Math.hypot(p.x - pointer.x, p.y - pointer.y) < gap * 2.5) {
          p.px = p.x - vx * 0.6;
          p.py = p.y - vy * 0.6;
        }

    // 4. Sticks: push both ends back toward the rest length. Overstretched sticks snap.
    for (let pass = 0; pass < ITERATIONS; pass++)
      sticks = sticks.filter(([a, b]) => {
        const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy) || 1;
        if (dist > gap * TEAR_AT) return false;
        const fix = ((dist - gap) / dist) * 0.5;
        if (!a.pinned) { a.x += dx * fix; a.y += dy * fix; }
        if (!b.pinned) { b.x -= dx * fix; b.y -= dy * fix; }
        return true;
      });

    // 5. Tearing: a fast swipe (or Shift) cuts every stick under the pointer's path.
    if (pointer.down && (pointer.cut || Math.hypot(vx, vy) > FAST_SWIPE)) cutAlong(pointer.px, pointer.py, pointer.x, pointer.y);
    pointer.px = pointer.x;
    pointer.py = pointer.y;

    draw();
    if (!calm) requestAnimationFrame(tick);
  }

  function draw() {
    const style = getComputedStyle(root);
    const grad = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.08 + gap * (ROWS - 1));
    grad.addColorStop(0, style.getPropertyValue("--cloth-top").trim() || "#f472b6");
    grad.addColorStop(1, style.getPropertyValue("--cloth-bottom").trim() || "#818cf8");
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const [a, b] of sticks) {
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.stroke();
    ctx.fillStyle = style.getPropertyValue("--cloth-pin").trim() || "#fff";
    for (const p of points)
      if (p.pinned) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
  }

  // With reduced motion the cloth is drawn at rest and only redrawn after an action.
  function settle() {
    for (let i = 0; i < 240; i++) tick();
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (calm) settle();
  }

  function moveTo(e) {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  }
  canvas.addEventListener("pointerdown", (e) => {
    moveTo(e);
    pointer.px = pointer.x;
    pointer.py = pointer.y;
    pointer.down = true;
    pointer.cut = e.shiftKey || e.button === 2;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    moveTo(e);
    if (calm && pointer.down && pointer.cut) { cutAlong(pointer.px, pointer.py, pointer.x, pointer.y); settle(); }
  });
  canvas.addEventListener("pointerup", () => (pointer.down = false));
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  // Buttons give keyboard users the same two actions.
  root.querySelector('[data-action="reset"]').addEventListener("click", resize);
  root.querySelector('[data-action="cut"]').addEventListener("click", () => {
    // a diagonal slash from one edge about halfway across, so a flap falls open
    const fromLeft = Math.random() < 0.5, y = h * (0.25 + Math.random() * 0.25);
    const x0 = fromLeft ? 0 : w, x1 = fromLeft ? w * 0.6 : w * 0.4;
    cutAlong(x0, y, x1, y + h * 0.18);
    if (calm) settle();
  });

  new ResizeObserver(resize).observe(canvas);
  if (!calm) requestAnimationFrame(tick);
});
