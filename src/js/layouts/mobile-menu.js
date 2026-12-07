import LenisScroll from "../class/Lenis";

class MobileMenu {
  constructor() {
    this.menu = document.querySelector(".menu");
    this.openButton = document.querySelector("[data-menu-open]");
    this.closeButton = document.querySelector("[data-menu-close]");
    this.mobile = window.matchMedia("(max-width: 991.98px)");
    this.background = [];
    if (!this.menu || !this.openButton || !this.closeButton) return;

    this.openButton.addEventListener("click", () => this.open());
    this.closeButton.addEventListener("click", () => this.close());
    this.menu.addEventListener("keydown", (event) => this.handleKey(event));
    this.mobile.addEventListener("change", (event) => {
      if (!event.matches && this.isOpen) this.close(false);
    });
    this.menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => { if (this.isOpen) this.close(false); });
    });
    this.menu.closest(".header").classList.add("menu-ready");
  }

  get isOpen() {
    return this.menu.classList.contains("menu-show");
  }

  open() {
    if (!this.mobile.matches || this.isOpen) return;
    LenisScroll.lenis.stop();
    this.menu.classList.add("menu-show");
    document.body.classList.add("menu-open");
    this.openButton.setAttribute("aria-expanded", "true");
    this.background = [...document.querySelectorAll("body > main, body > footer, body > .skip-link, .header-inner > :not(.menu)")]
      .filter((node) => !node.inert);
    this.background.forEach((node) => { node.inert = true; });
    this.closeButton.focus();
  }

  close(restoreFocus = true) {
    if (!this.isOpen) return;
    this.background.forEach((node) => { node.inert = false; });
    this.background = [];
    this.menu.classList.remove("menu-show");
    document.body.classList.remove("menu-open");
    this.openButton.setAttribute("aria-expanded", "false");
    LenisScroll.lenis.start();
    if (restoreFocus) this.openButton.focus();
  }

  handleKey(event) {
    if (!this.isOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      this.close();
    } else if (event.key === "Tab") {
      const nodes = [...this.menu.querySelectorAll("a[href], button:not([disabled])")];
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }
}

new MobileMenu();
