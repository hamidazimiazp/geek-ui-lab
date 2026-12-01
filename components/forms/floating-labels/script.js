// Demo only: stop the form from reloading the page.
// The floating labels and the colors are pure CSS.
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
});
