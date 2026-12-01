// One line of logic: the slider value becomes --p, and CSS clips the top image.
const compare = document.querySelector(".cmp");

compare.querySelector("input").addEventListener("input", (event) => {
  compare.style.setProperty("--p", `${event.target.value}%`);
});
