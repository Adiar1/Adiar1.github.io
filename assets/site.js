// Keeps the bottom roll in step with the page: its shade on the paper only
// shows once there is paper above it, and (unless the visitor asks for less
// motion) the roll thins and its coil turns as more of the scroll is let out.
// The page works the same without this.
(function () {
  var scroll = document.querySelector(".scroll");
  if (!scroll) return;
  var topRoll = scroll.querySelector(".roll-top");
  var bottomTube = scroll.querySelector(".roll-bottom .tube");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var queued = false;
  function update() {
    queued = false;
    var box = scroll.getBoundingClientRect();
    var gap = bottomTube.getBoundingClientRect().top - topRoll.getBoundingClientRect().bottom;
    scroll.style.setProperty("--open", Math.min(Math.max(gap / 24, 0), 1).toFixed(3));
    if (calm) return;
    var out = Math.min(Math.max(window.innerHeight - box.top, 0), box.height);
    scroll.style.setProperty("--p", (out / box.height).toFixed(4));
    scroll.style.setProperty("--turn", (out * 0.6).toFixed(1) + "deg");
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  update();
})();
