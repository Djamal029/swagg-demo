/* Thème du visiteur (Swagg par défaut, couleurs du logo), appliqué avant l'affichage. Les pastilles le changent. */
(function () {
  var ok = ["swagg", "marine", "minuit", "foret"], t = "swagg";
  try { var s = localStorage.getItem("sw-theme"); if (ok.indexOf(s) !== -1) t = s; } catch (e) {}
  document.documentElement.setAttribute("data-theme", t);
  document.addEventListener("DOMContentLoaded", function () {
    var bs = document.querySelectorAll("[data-set-theme]");
    function sync() { bs.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-theme") === document.documentElement.getAttribute("data-theme"))); }); }
    bs.forEach(function (b) {
      b.addEventListener("click", function () {
        document.documentElement.setAttribute("data-theme", b.getAttribute("data-set-theme"));
        try { localStorage.setItem("sw-theme", b.getAttribute("data-set-theme")); } catch (e) {}
        sync();
      });
    });
    sync();
  });
})();
