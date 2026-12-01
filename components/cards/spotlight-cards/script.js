// Send the pointer position to CSS as --x and --y on every card.
// CSS draws the light with radial-gradient(at var(--x) var(--y)).
const grid = document.querySelector(".grid");
const cards = grid.querySelectorAll(".c");

grid.addEventListener("pointermove", (event) => {
  cards.forEach((card) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - box.left}px`);
    card.style.setProperty("--y", `${event.clientY - box.top}px`);
  });
});
