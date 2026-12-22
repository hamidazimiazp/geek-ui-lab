const SLICES = 18; // columns the element is cut into
const DURATION = 1700; // ms for the whole effect
const SPREAD = 190; // how far the grains fly, in px
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let uid = 0;

// Cut the element into columns. Every column gets a copy and its own dust filter.
function slice(el) {
  const box = el.getBoundingClientRect();
  const id = `dust-${++uid}`;
  const w = box.width / SLICES;
  const dust = document.createElement("div");
  dust.className = "dust";
  dust.inert = true;
  dust.style.font = getComputedStyle(el).font; // the copies live in <body>, keep the inherited font
  dust.style.cssText += `;left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px`;

  const filters = Array.from({ length: SLICES }, (_, i) => `
    <filter id="${id}-${i}" x="-900%" y="-120%" width="1900%" height="340%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="${i + 1}" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" result="grains" />
      <feColorMatrix in="noise" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 9 0 9" result="holes" />
      <feComposite in="grains" in2="holes" operator="in" />
    </filter>`).join("");
  dust.innerHTML = `<svg class="dust-defs" aria-hidden="true">${filters}</svg>`;

  for (let i = 0; i < SLICES; i++) {
    const column = document.createElement("div");
    column.className = "dust-slice";
    column.style.cssText = `left:${i * w}px;width:${w}px`;
    const copy = el.cloneNode(true);
    copy.style.cssText += `;left:${-i * w}px;width:${box.width}px;height:${box.height}px;visibility:visible;` +
      `clip-path:inset(0 ${box.width - (i + 1) * w - 0.5}px 0 ${i * w}px)`;
    column.append(copy);
    dust.append(column);
  }
  document.body.append(dust);
  return dust;
}

// Draw the effect at p (0 = whole, 1 = gone). Columns start one after another.
function paint(dust, p) {
  dust.querySelectorAll(".dust-slice").forEach((column, i) => {
    const start = (i / SLICES) * 0.5;
    const k = Math.min(1, Math.max(0, (p - start) / 0.5));
    const filter = dust.querySelectorAll("filter")[i];
    filter.children[1].setAttribute("scale", SPREAD * k ** 1.4);
    // fewer and fewer grains survive the threshold
    filter.children[2].setAttribute("values", `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 9 0 ${1.5 - 8.5 * k}`);
    column.style.filter = k > 0 ? `url(#${filter.id})` : "none";
    column.style.transform = `translate(${70 * k * k}px, ${-55 * k * k}px)`;
    column.style.opacity = k < 1 ? 1 : 0;
  });
}

function play(el, from, to) {
  if (calm.matches) return Promise.resolve();
  const dust = slice(el);
  paint(dust, from);
  el.style.visibility = "hidden";
  return new Promise((done) => {
    const t0 = performance.now();
    requestAnimationFrame(function frame(now) {
      const t = Math.min(1, Math.max(0, (now - t0) / DURATION));
      paint(dust, from + (to - from) * t);
      if (t < 1) return requestAnimationFrame(frame);
      el.style.visibility = "";
      dust.remove();
      done();
    });
  });
}
const snap = (el) => play(el, 0, 1); // to dust
const unsnap = (el) => play(el, 1, 0); // and back

/* Demo: delete with dust, close the gap, undo */
const list = document.querySelector(".files");
const undo = document.querySelector(".undo");
const status = document.querySelector("[role=status]");
const removed = [];

// Slide the remaining rows from their old place to the new one (FLIP)
function reflow(change) {
  const rows = [...list.children];
  const before = rows.map((r) => r.getBoundingClientRect().top);
  change();
  if (calm.matches) return;
  rows.forEach((row, i) => {
    const dy = before[i] - row.getBoundingClientRect().top;
    if (row.isConnected && dy) {
      row.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 350, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  });
}

list.addEventListener("click", async (e) => {
  const button = e.target.closest(".file-delete");
  if (!button || button.disabled) return;
  const row = button.closest(".file");
  const name = row.querySelector("b").textContent;
  button.disabled = true;
  await snap(row);
  const next = row.nextElementSibling;
  removed.push({ row, next });
  reflow(() => row.remove());
  button.disabled = false;
  undo.disabled = false;
  status.textContent = `${name} deleted`;
  (next?.querySelector(".file-delete") || undo).focus({ preventScroll: true });
});

undo.addEventListener("click", async () => {
  const last = removed.pop();
  if (!last) return;
  const { row, next } = last;
  reflow(() => list.insertBefore(row, next?.isConnected ? next : null));
  undo.disabled = !removed.length;
  status.textContent = `${row.querySelector("b").textContent} restored`;
  await unsnap(row);
});
