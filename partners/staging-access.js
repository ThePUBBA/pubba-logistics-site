// Only the local staging-backed demonstration is authorized. Hosted links stay
// disabled until the secure app has a separately approved staging deployment.
if (["localhost", "127.0.0.1"].includes(window.location.hostname)) {
  const paths = { apply: "/partners/apply/pubba-logistics-demo", login: "/partners/login" };
  document.querySelectorAll("[data-partner]").forEach((link) => {
    link.href = "http://localhost:3000" + paths[link.dataset.partner];
    link.removeAttribute("aria-disabled");
    link.addEventListener("click", () => {
      if (typeof window.gtag === "function") window.gtag("event", "partner_portal_click", { source: "partner_page", action: link.dataset.partner });
    });
  });
  document.getElementById("access-status").textContent = "Local demonstration · connected only to the existing staging system. Use synthetic information only.";
}
