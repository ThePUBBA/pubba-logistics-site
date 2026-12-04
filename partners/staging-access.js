// Exact host allowlist: production and arbitrary previews remain disabled.
const localDemo = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const hostedDemo = window.location.hostname === "staging--pubbalogistics.netlify.app" && window.location.protocol === "https:";
if (localDemo || hostedDemo) {
  const applicantOrigin = localDemo ? "http://localhost:3000" : "https://pubba-os-demo.vercel.app";
  const paths = { apply: "/partners/apply/pubba-logistics-demo", login: "/partners/login" };
  document.querySelectorAll("[data-partner]").forEach((link) => {
    if (!Object.hasOwn(paths, link.dataset.partner)) return;
    link.href = applicantOrigin + paths[link.dataset.partner];
    link.removeAttribute("aria-disabled");
    link.addEventListener("click", () => {
      if (typeof window.gtag === "function") window.gtag("event", "partner_portal_click", { source: "partner_page", action: link.dataset.partner });
    });
  });
  document.getElementById("access-status").textContent = (localDemo ? "Local demonstration" : "Staging demonstration") + " · connected only to the existing staging system. Use synthetic information only.";
}
