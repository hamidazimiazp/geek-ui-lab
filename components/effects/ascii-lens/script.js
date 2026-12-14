// ASCII Lens: a picture is shrunk to a tiny grid, every pixel's brightness picks
// a character from a ramp, and a round lens clips the real picture back in.
document.querySelectorAll(".ascii").forEach((root) => {
  const canvas = root.querySelector(".ascii-canvas");
  const ctx = canvas.getContext("2d");
  const RAMP = " .:-=+*#%@"; // dark → bright; longer ramps give finer shading
  const CELLS = 72; // characters per row (more = sharper, more CPU)
  const LENS = 0.2; // lens radius as a share of the canvas width
  const NOISE = 4; // width of the scrambled ring around the lens, in cells
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. A tiny canvas: drawing the picture into it averages each block of pixels into one.
  const small = document.createElement("canvas");
  const sctx = small.getContext("2d", { willReadFrequently: true });
  small.width = small.height = CELLS;

  let source = sampleImage(); // anything drawImage accepts: <img>, <video>, <canvas>
  let w = 0, lensR = 0, invert = false, frame = 0, stream = null;
  const lens = { x: 0, y: 0, idle: true };

  // Draws `src` center-cropped to a square, so any photo fills the grid.
  function cover(c, src, size) {
    const sw = src.videoWidth || src.naturalWidth || src.width;
    const sh = src.videoHeight || src.naturalHeight || src.height;
    const s = Math.min(sw, sh);
    c.drawImage(src, (sw - s) / 2, (sh - s) / 2, s, s, 0, 0, size, size);
  }

  function draw() {
    frame++;
    if (lens.idle && !calm) {
      const k = frame * 0.015;
      lens.x = w / 2 + Math.sin(k * 1.1) * w * 0.28;
      lens.y = w / 2 + Math.sin(k * 1.7) * w * 0.26;
    }
    const css = getComputedStyle(root);
    const from = hex(css.getPropertyValue("--ascii-from").trim() || "#f472b6");
    const to = hex(css.getPropertyValue("--ascii-to").trim() || "#818cf8");
    const cell = w / CELLS;

    // 2. Read every pixel of the tiny picture once: 4 numbers (r, g, b, a) per pixel.
    cover(sctx, source, CELLS);
    const px = sctx.getImageData(0, 0, CELLS, CELLS).data;

    ctx.fillStyle = css.getPropertyValue("--ascii-bg").trim() || "#07080c";
    ctx.fillRect(0, 0, w, w);
    ctx.font = `700 ${cell * 1.08}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let y = 0; y < CELLS; y++) {
      for (let x = 0; x < CELLS; x++) {
        const i = (y * CELLS + x) * 4;
        const cx = x * cell + cell / 2, cy = y * cell + cell / 2;
        const d = Math.hypot(cx - lens.x, cy - lens.y);
        if (d < lensR - 2) continue; // inside the lens the real picture shows

        // 3. Brightness (how bright the eye sees it) → index into the ramp.
        let l = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
        if (invert) l = 1 - l;
        let ch = RAMP[Math.min(RAMP.length - 1, Math.floor(l * RAMP.length))];
        // The ring around the lens scrambles, like the text is "decoding".
        if (!calm && d < lensR + cell * NOISE) ch = RAMP[1 + ((x * 7 + y * 13 + frame) % (RAMP.length - 1))];
        if (ch === " ") continue;

        const k = x / CELLS, b = 0.45 + Math.min(1, l * 1.6);
        const r = (from[0] + (to[0] - from[0]) * k) * b;
        const g = (from[1] + (to[1] - from[1]) * k) * b;
        const bl = (from[2] + (to[2] - from[2]) * k) * b;
        ctx.fillStyle = `rgb(${r | 0},${g | 0},${bl | 0})`;
        ctx.fillText(ch, cx, cy);
      }
    }

    // 4. The lens: clip a circle and draw the real picture inside it.
    ctx.save();
    ctx.beginPath();
    ctx.arc(lens.x, lens.y, lensR, 0, Math.PI * 2);
    ctx.clip();
    cover(ctx, source, w);
    ctx.restore();
    const ring = ctx.createLinearGradient(lens.x - lensR, 0, lens.x + lensR, 0);
    ring.addColorStop(0, `rgb(${from})`);
    ring.addColorStop(1, `rgb(${to})`);
    ctx.strokeStyle = ring;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(lens.x, lens.y, lensR, 0, Math.PI * 2);
    ctx.stroke();
  }

  function loop() {
    draw();
    requestAnimationFrame(loop);
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    canvas.width = canvas.height = Math.round(w * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lensR = w * LENS;
    lens.x = lens.y = w / 2;
    if (calm) draw();
  }

  function moveLens(x, y) {
    lens.x = Math.max(0, Math.min(w, x));
    lens.y = Math.max(0, Math.min(w, y));
    lens.idle = false;
    if (calm) draw();
  }

  const at = (e) => {
    const r = canvas.getBoundingClientRect();
    moveLens(e.clientX - r.left, e.clientY - r.top);
  };
  canvas.addEventListener("pointermove", at);
  canvas.addEventListener("pointerdown", at);
  canvas.addEventListener("pointerleave", () => (lens.idle = true));
  canvas.addEventListener("blur", () => (lens.idle = true));

  // Keyboard: arrows move the lens (Shift = faster), + and - change its size.
  canvas.addEventListener("keydown", (e) => {
    const s = e.shiftKey ? 60 : 20;
    const moves = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] };
    if (moves[e.key]) moveLens(lens.x + moves[e.key][0], lens.y + moves[e.key][1]);
    else if (e.key === "+" || e.key === "=") lensR = Math.min(w * 0.45, lensR * 1.15);
    else if (e.key === "-") lensR = Math.max(w * 0.06, lensR / 1.15);
    else return;
    e.preventDefault();
    if (calm) draw();
  });

  // Your own photo: read the file into an <img> and swap the source.
  root.querySelector('[data-action="file"]').addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      stopCamera();
      source = img;
      if (calm) draw();
    };
    img.src = URL.createObjectURL(file);
  });

  // Webcam: a <video> is a valid drawImage source, so every frame is converted live.
  const camBtn = root.querySelector('[data-action="camera"]');
  camBtn.setAttribute("aria-pressed", "false");
  function stopCamera() {
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
    camBtn.setAttribute("aria-pressed", "false");
  }
  camBtn.addEventListener("click", async () => {
    if (stream) {
      stopCamera();
      source = sampleImage();
      return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = Object.assign(document.createElement("video"), { muted: true, playsInline: true, srcObject: stream });
      await video.play();
      source = video;
      camBtn.setAttribute("aria-pressed", "true");
      if (calm) setInterval(draw, 500); // a calm, slow refresh instead of 60 fps
    } catch {
      camBtn.textContent = "No webcam";
    }
  });

  const invBtn = root.querySelector('[data-action="invert"]');
  invBtn.setAttribute("aria-pressed", "false");
  invBtn.addEventListener("click", () => {
    invert = !invert;
    invBtn.setAttribute("aria-pressed", String(invert));
    if (calm) draw();
  });

  new ResizeObserver(resize).observe(canvas);
  if (!calm) requestAnimationFrame(loop);
});

function hex(h) {
  const n = parseInt(h.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// A built-in picture so the demo works with no files: a lit planet with a ring.
function sampleImage() {
  const S = 480, c = document.createElement("canvas"), g = c.getContext("2d");
  c.width = c.height = S;
  const sky = g.createLinearGradient(0, 0, 0, S);
  sky.addColorStop(0, "#1c1236");
  sky.addColorStop(1, "#05060a");
  g.fillStyle = sky;
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) {
    g.fillStyle = `rgba(255,255,255,${((i * 37) % 10) / 12})`;
    g.fillRect((i * 97) % S, (i * 53 + i * i) % S, 2, 2);
  }
  const ring = (front) => {
    g.save();
    g.translate(S / 2, S / 2);
    g.rotate(-0.35);
    g.scale(1, 0.28);
    g.lineWidth = 34;
    g.strokeStyle = "#f9d77e";
    g.beginPath();
    g.arc(0, 0, 200, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
    g.stroke();
    g.restore();
  };
  ring(false);
  const p = g.createRadialGradient(S * 0.4, S * 0.38, 10, S / 2, S / 2, 150);
  p.addColorStop(0, "#ffffff");
  p.addColorStop(0.35, "#f6a5d0");
  p.addColorStop(0.8, "#6d4bd1");
  p.addColorStop(1, "#130d2b");
  g.fillStyle = p;
  g.beginPath();
  g.arc(S / 2, S / 2, 140, 0, Math.PI * 2);
  g.fill();
  ring(true);
  return c;
}
