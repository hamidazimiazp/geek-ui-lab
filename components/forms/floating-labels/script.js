// Demo only: stop the form from reloading the page.
// The floating labels, colors and hints are pure CSS.
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
});
