const island = document.querySelector(".island");
const views = [...island.querySelectorAll(".island-view")];
const buttons = document.querySelectorAll("[data-go]");

// Show one view: measure it, hand its size to CSS, and let the spring do the rest.
function show(name) {
  const next = views.find((v) => v.dataset.name === name);
  island.style.setProperty("--w", `${next.offsetWidth}px`);
  island.style.setProperty("--h", `${next.offsetHeight}px`);
  island.dataset.view = name;
  views.forEach((v) => v.classList.toggle("is-on", v === next));
  buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.go === name));
}

buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.go)));
