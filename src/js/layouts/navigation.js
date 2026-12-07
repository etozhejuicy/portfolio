// Keep the static current-page marker in sync with both Vite and clean URLs.
function pageKey(path) {
  const name = path.replace(/\/+$/, "").split("/").pop() || "";
  return name.replace(/\.html$/, "") || "index";
}

function initNavigation() {
  const page = [...document.documentElement.classList].find((name) => /^portfolio-(index|works|about|contacts)$/.test(name));
  const current = page ? page.slice("portfolio-".length) : pageKey(window.location.pathname);
  document.querySelectorAll("nav .nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    const active = (href === "./" ? "index" : pageKey(new URL(href, window.location.href).pathname)) === current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

// The HTML supplies the correct current-page marker even when JavaScript is unavailable.
document.addEventListener("DOMContentLoaded", initNavigation, { once: true });
