import LenisScroll from "../class/Lenis";

const loader = document.createElement("div");

class Preloader {
  constructor() {
    this.options = {
      init: true,
      duration: 1500,
      closing: 1000,
      remove: 500,
      infinite: false,
      finish: false,
      activeClass: "preloader-active",
      hiddenClass: "preloader-hidden",
    };
    this.events();
  }

  events() {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) LenisScroll.lenis.stop();
    window.addEventListener("DOMContentLoaded", () => {
      this.init();
    });
  }

  updateFinishState(finish) {
    this.options = { ...this.options, finish };
    this.updateAnimationState();
  }

  updateAnimationState() {
    // console.log("updateAnimationState method is being executed");
  }

  isFinished() {
    return this.options.finish;
  }

  getOptions() {
    return this.options;
  }

  init() {
    if (this.options.init && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let main = document.querySelector("main");

      if (!main) { LenisScroll.lenis.start(); return; }
      loader.classList.add("preloader");
      loader.setAttribute("role", "status");
      loader.setAttribute("aria-label", "Загрузка страницы");
      loader.innerHTML = `
            <div class="preloader-container">
                <div class="preloader-spinner" aria-hidden="true"></div>
            </div>
        `;

      main.parentElement.prepend(loader);
      this.animatedList();
    } else {
      LenisScroll.lenis.start();
      this.updateFinishState(true);
      document.dispatchEvent(new Event('portfolio:ready'));
    }
  }

  animatedList() {
    document.documentElement.style.display = 'block';
    document.body.classList.remove('preloader-init');
    document.body.classList.add(this.options.activeClass);

    if (this.options.infinite == false) {
      setTimeout(() => {
        this.closing();
      }, this.options.duration);
    }
  }

  closing() {
    document.querySelector('.preloader').style.transform = 'scale(0)';
    document.body.classList.remove(this.options.activeClass);
    document.body.classList.add(this.options.hiddenClass);
    this.destroy();
  }

  destroy() {
    setTimeout(() => {
      document.body.classList.remove(this.options.hiddenClass);
      LenisScroll.lenis.start();
      this.updateFinishState(true);
      document.dispatchEvent(new Event("portfolio:ready"));

      setTimeout(() => {
        loader.remove();
      }, this.options.remove);
    }, this.options.closing);
  }
}

export default Preloader;
