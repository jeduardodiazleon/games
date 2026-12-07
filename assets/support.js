/* Opens and closes the Support dialog (payment links and QR codes). */
(() => {
  "use strict";
  const dlg = document.getElementById("support");
  const open = document.getElementById("openSupport");
  if (!dlg || !open) return;
  open.addEventListener("click", () => dlg.showModal());
  dlg.querySelector(".support-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
})();
