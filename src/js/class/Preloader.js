import LenisScroll from "../class/Lenis";

// A short branded entrance, not a simulated percentage of downloaded assets.
class Preloader {
  constructor() {
    this.options = { init: true, duration: 480, closing: 280, finish: false };
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.init(), { once: true });
    } else {
      this.init();
    }
  }

  isFinished() { return this.options.finish; }
  getOptions() { return this.options; }

  init() {
    if (!this.options.init || this.reduceMotion.matches || !document.querySelector("main")) {
      this.finish();
      return;
    }

    this.loader = document.createElement("div");
    this.loader.className = "preloader";
    this.loader.setAttribute("role", "status");
    this.loader.innerHTML = `
      <div class="preloader-content">
        <div class="preloader-mark" aria-hidden="true"><img src="./logo.svg" alt="" /></div>
        <span class="preloader-name" aria-hidden="true">Serj / Portfolio</span>
        <span class="preloader-track" aria-hidden="true"></span>
        <span class="preloader-label">Загрузка страницы</span>
      </div>`;
    document.body.prepend(this.loader);
    this.resumeLenis = !LenisScroll.lenis.isStopped;
    LenisScroll.stop();
    document.body.classList.add("preloader-active");
    // Avoid keyboard focus reaching the content underneath the opaque overlay.
    this.inertNodes = [...document.querySelectorAll("body > header, body > main, body > footer")]
      .filter((node) => !node.inert);
    this.inertNodes.forEach((node) => { node.inert = true; });
    setTimeout(() => this.close(), this.options.duration);
  }

  close() {
    this.loader.classList.add("is-closing");
    setTimeout(() => this.finish(), this.reduceMotion.matches ? 0 : this.options.closing);
  }

  finish() {
    if (this.options.finish) return;
    this.loader?.remove();
    this.inertNodes?.forEach((node) => { node.inert = false; });
    document.body.classList.remove("preloader-active");
    if (this.resumeLenis) LenisScroll.start();
    this.options.finish = true;
    document.dispatchEvent(new Event("portfolio:ready"));
  }
}

export default Preloader;
