(function () {
  function setLang(lang) {
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang") !== lang;
    });
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = lang === "es" ? btn.dataset.labelEs : btn.dataset.labelEn;
      btn.dataset.current = lang;
    });
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lang-toggle]");
    if (!btn) return;
    var next = (btn.dataset.current || "en") === "en" ? "es" : "en";
    setLang(next);
  });
})();
