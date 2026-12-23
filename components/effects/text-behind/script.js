const calm = matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".depth").forEach((scene) => {
  let target = [0, 0];
  let now = [0, 0];
  let frame = 0;

  // Ease towards the pointer, then stop
  function follow() {
    now = now.map((v, i) => v + (target[i] - v) * 0.08);
    scene.style.setProperty("--x", now[0].toFixed(4));
    scene.style.setProperty("--y", now[1].toFixed(4));
    const moving = now.some((v, i) => Math.abs(target[i] - v) > 0.001);
    frame = moving ? requestAnimationFrame(follow) : 0;
  }
  function look(x, y) {
    if (calm.matches) return;
    target = [x, y];
    frame ||= requestAnimationFrame(follow);
  }

  scene.addEventListener("pointermove", (e) => {
    const box = scene.getBoundingClientRect();
    look(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1);
  });
  scene.addEventListener("pointerleave", () => look(0, 0));
});
