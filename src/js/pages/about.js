import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

class About {
    constructor() {
        this.events();
    }

    events() {
        this.init();
    }

    init() {
        gsap.registerPlugin(ScrollTrigger);

        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            this.animateCircle();
            document.documentElement.classList.add("about-animated");
        }
    }

    animateCircle() {
        gsap.to(".circle", {
            width: window.innerWidth >= 768 ? "300vmax" : "600vmax",
            height: window.innerWidth >= 768 ? "300vmax" : "600vmax",
            duration: 2,
            scrollTrigger: {
                // pin: true,
                trigger: ".section-description",
                start: "top 100%",
                end: "bottom top",
                scrub: 0.5,
                // markers: true
            },
        });

        // titles animation
        const titleLines = document.querySelectorAll("[title-lines-animation]");

        const titleLineAnim = gsap.timeline({
            defaults: {
                duration: 1,
                ease: "none",
            },
            scrollTrigger: {
                start: "top center",
                end: "75% 100%",
                scrub: 0.5,
                // markers: true,
            },
        });

        titleLineAnim.fromTo(
            titleLines, {
                x: (index, target) =>
                    index % 2 ? window.innerWidth : -window.innerWidth,
                immediateRender: false,
                opacity: 0,
            }, {
                x: 0,
                opacity: 1,
            },
            2
        );

        // text animation
        const textLines = document.querySelectorAll("[text-lines-animation]");

        const textLineAnim = gsap.timeline({
            defaults: {
                duration: 1,
                ease: "power4.in",
            },
            scrollTrigger: {
                start: "top center",
                end: "75% 100%",
                scrub: 0.5,
                // markers: true,
            },
        });

        textLineAnim.fromTo(
            textLines, {
                opacity: 0,
                zIndex: -1,
            }, {
                opacity: 1,
                zIndex: 1,
            },
            2
        );

        // over text animation
        const overLines = document.querySelectorAll("[over-lines-animation]");

        const overLineAnim = gsap.timeline({
            defaults: {
                duration: 2,
                delay: 1,
                ease: "back",
            },
            scrollTrigger: {
                trigger: ".section-over",
                start: "top bottom",
                end: "bottom 100%",
                scrub: 2,
                // markers: true,
            },
        });

        overLineAnim.fromTo(
            overLines, {
                y: 100,
                scale: 2,
            }, {
                y: 0,
                scale: 1,
            }
        );
    }
}

new About();
