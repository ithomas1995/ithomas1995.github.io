// Looping clips play only while on screen, and never for people who ask for reduced motion.
(function () {
  var clips = document.querySelectorAll('video.loop');
  if (!clips.length) return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (still.matches || !('IntersectionObserver' in window)) {
    clips.forEach(function (v) { v.setAttribute('controls', ''); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { rootMargin: '120px 0px', threshold: 0.25 });
  clips.forEach(function (v) { io.observe(v); });
})();
