// The bottom roll thins and its end turns as more of the scroll is let out.
// The page works the same without this.
(function () {
  var scroll = document.querySelector(".scroll");
  if (!scroll || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var queued = false;
  function update() {
    queued = false;
    var box = scroll.getBoundingClientRect();
    var out = Math.min(Math.max(window.innerHeight - box.top, 0), box.height);
    scroll.style.setProperty("--p", (out / box.height).toFixed(4));
    scroll.style.setProperty("--turn", (out * 0.45).toFixed(1) + "deg");
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  update();
})();
