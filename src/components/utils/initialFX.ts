import gsap from "gsap";

export function initialFX() {
  gsap.set(".landing-section", { opacity: 1, y: 0 });
  gsap.set(".landing-container", { opacity: 1, y: 0 });
  gsap.set(".landing-intro", { opacity: 1, y: 0 });
  gsap.set(".landing-info", { opacity: 1, y: 0 });
  gsap.set(".landing-h2-1", { opacity: 1 });
  gsap.set(".landing-h2-info", { opacity: 1 });
}

export function LoopText() {}
