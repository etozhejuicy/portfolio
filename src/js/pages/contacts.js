import gsap from "gsap";
import Feedback from "../components/feedback";


class Contacts {
    constructor() {
        this.events();
    }

    events() {
        this.init();
    }

    init() {
        new Feedback();
        this.afterPreloader();
    }

    afterPreloader() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        document.addEventListener("portfolio:ready", () => this.formShow(), { once: true });
    }

    formShow() {
        let card = document.querySelector("[card-form]");

        let cardAnim = gsap.timeline({
            defaults: {
                duration: 2,
                ease: "back",
            },
        });

        cardAnim.fromTo(
            card, {
                opacity: 0,
            }, {
                opacity: 1,
            }
        );
    }
}

new Contacts();
