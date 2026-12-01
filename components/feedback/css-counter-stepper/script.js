// Click a step to make it the current one.
// The numbers and check marks come from CSS counters, not from this script.
const steps = [...document.querySelectorAll(".steps li")];

steps.forEach((step, index) => {
  step.addEventListener("click", () => {
    steps.forEach((item, i) => {
      item.className = i < index ? "done" : i === index ? "now" : "";
      if (i === index) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
  });
});
