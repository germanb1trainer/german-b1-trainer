/* Legal pages: follow the app's light/dark choice (germanB1Trainer.v1 → theme). Read-only; stores nothing. */
(function () {
  "use strict";
  var theme = null;
  try { var s = JSON.parse(localStorage.getItem("germanB1Trainer.v1") || "null"); if (s && (s.theme === "light" || s.theme === "dark")) theme = s.theme; } catch (e) { /* ignore */ }
  if (!theme) theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme);
})();
