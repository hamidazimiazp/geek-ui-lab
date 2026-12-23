const MAX = 2; // size of the icon right under the pointer
const REACH = 2.6; // how many icons away the effect is felt
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// distance (in icons) -> scale: a smooth hill, MAX in the middle and 1 at the edges
function hill(distance) {
  const k = Math.min(Math.abs(distance) / REACH, 1);
  return 1 + (MAX - 1) * Math.cos((k * Math.PI) / 2) ** 2;
}

document.querySelectorAll(".dock").forEach((dock) => {
  const items = [...dock.querySelectorAll(".dock-item")];
  const scale = items.map(() => 1);
  let pointer = null; // pointer position, counted in icons
  let frame = 0;

  function update() {
    let moving = false;
    items.forEach((item, i) => {
      const goal = pointer === null ? 1 : hill(i - pointer);
      scale[i] += (goal - scale[i]) * 0.22;
      moving ||= Math.abs(goal - scale[i]) > 0.002;
      item.style.setProperty("--s", scale[i].toFixed(3));
    });
    frame = moving ? requestAnimationFrame(update) : 0;
  }
  function point(position) {
    if (calm.matches) position = null;
    pointer = position;
    frame ||= requestAnimationFrame(update);
  }

  dock.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    // measure from the middle: it stays still while the dock grows
    const box = dock.getBoundingClientRect();
    const step = parseFloat(getComputedStyle(dock).gap) / 0.18 * 1.18;
    point((e.clientX - box.left - box.width / 2) / step + (items.length - 1) / 2);
  });
  dock.addEventListener("pointerleave", () => point(null));
  dock.addEventListener("focusin", (e) => {
    if (e.target.matches(":focus-visible")) point(items.indexOf(e.target.closest(".dock-item")));
  });
  dock.addEventListener("focusout", () => point(null));

  dock.addEventListener("click", (e) => {
    const item = e.target.closest(".dock-item");
    if (!item) return;
    item.classList.add("is-bouncing");
    item.addEventListener("animationend", () => item.classList.remove("is-bouncing"), { once: true });
  });
});
