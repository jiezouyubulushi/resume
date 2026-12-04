/* ==========================================================
   四页共用交互脚本：滚动入场动画 + 技能条填充
   ========================================================== */
(function () {
  "use strict";

  // 滚动入场
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });

  // 技能条填充
  var barObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.getAttribute("data-width");
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".skill-fill").forEach(function (el) { barObserver.observe(el); });
})();
