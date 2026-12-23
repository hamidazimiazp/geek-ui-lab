const viewer = document.querySelector(".viewer");
const picture = viewer.querySelector(".art");
let opener = null;

// Move the name "picture" from one element to the other while the page changes.
// The browser takes a photo before and after, and animates between the two.
function morph(from, to, change) {
  if (!document.startViewTransition) return change();
  from.style.viewTransitionName = "picture";
  const transition = document.startViewTransition(() => {
    from.style.viewTransitionName = "";
    to.style.viewTransitionName = "picture";
    change();
  });
  transition.finished.finally(() => (to.style.viewTransitionName = ""));
}

function open(tile) {
  opener = tile;
  morph(tile, picture, () => {
    picture.querySelector("use").setAttribute("href", `#${tile.dataset.art}`);
    viewer.querySelector("h2").textContent = tile.dataset.title;
    viewer.querySelector("p").textContent = tile.dataset.text;
    viewer.showModal();
  });
}
function close() {
  if (viewer.open) morph(picture, opener, () => viewer.close());
}

document.querySelector(".gallery").addEventListener("click", (e) => {
  const tile = e.target.closest(".tile");
  if (tile) open(tile);
});
viewer.querySelector(".viewer-close").addEventListener("click", close);
viewer.addEventListener("click", (e) => e.target === viewer && close()); // the backdrop
viewer.addEventListener("cancel", (e) => {
  e.preventDefault(); // Escape: close with the animation too
  close();
});
