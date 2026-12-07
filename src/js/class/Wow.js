// Progressive enhancement: content remains visible until an animation actually starts.
class Wow {
  constructor() {
    document.addEventListener("DOMContentLoaded", () => this.init(), { once: true });
  }

  init() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        const duration = target.dataset.animDuration || target.dataset.wowDuration || "0.5s";
        const delay = target.dataset.animDelay || target.dataset.wowDelay || "0s";
        const effect = target.dataset.animEffect || "fadeIn";
        target.style.animation = `${effect} ${duration} ease ${delay} both`;
      });
    });
    document.querySelectorAll(".wow").forEach((element) => observer.observe(element));
  }
}

export default new Wow();
