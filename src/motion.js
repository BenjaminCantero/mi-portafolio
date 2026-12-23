import { useEffect } from "react";
import { animateMini as animate, inView } from "framer-motion/dom";

// Un observador bloqueado no debe impedir que React hidrate la página.
export function observeSize(elements, update) {
  if (!window.ResizeObserver) return;
  let observer;
  try {
    observer = new ResizeObserver(update);
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  } catch {
    observer?.disconnect();
  }
}

// Los elementos parten de su estado final. Solo se animan al cruzar el
// borde inferior, nunca al restaurar el scroll o llegar a un ancla.
export function usePageMotion() {
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set();
    const tokens = getComputedStyle(document.documentElement);
    const value = (name) => parseFloat(tokens.getPropertyValue(name));
    const ease = tokens.getPropertyValue("--out").split(",").map(Number);

    function enter(elements, depth = 1, offset = 0) {
      const distance = value("--rise") * depth;
      const controls = animate(elements, {
        transform: [`translateY(${distance}px) scale(${depth > 1 ? 0.965 : 1})`, "none"],
        opacity: [0.32, 1],
      }, {
        duration: value("--enter") / 1000,
        delay: (index) => (offset + index) * value("--step") / 1000,
        ease,
      });
      running.add(controls);
      controls.finished.then(() => running.delete(controls));
    }

    function reveal(el, entry) {
      if (reduced.matches || entry.boundingClientRect.top < innerHeight * 0.55) return;
      if (el.matches(".stage-duo")) {
        enter(el.querySelector(".screen"), 1.25);
        enter(el.querySelector(".phone-slot"), 2, 2);
      } else if (el.matches(".stage-phones")) {
        enter(el.querySelectorAll("picture"), 1.25);
      } else if (el.matches(".skill-groups > div")) {
        enter(el.querySelectorAll("li"), 0.6);
      } else if (el.matches(".certs li")) {
        const columns = getComputedStyle(el.parentElement).gridTemplateColumns.split(" ").length;
        const index = Array.from(el.parentElement.children).indexOf(el);
        enter(el, 1, (index % columns) * 1.5);
      } else {
        enter(el, 0.8);
      }
    }

    const targets = ".stage, .case-intro, .case-detail, .certs li, .skill-groups > div, .about-text, .contact .split";
    let stop;
    try {
      stop = inView(targets, reveal, { margin: "0px 0px -32px 0px" });
    } catch {
      return;
    }

    const finish = () => running.forEach((controls) => controls.complete());
    reduced.addEventListener("change", finish);
    window.addEventListener("beforeprint", finish);
    return () => {
      stop();
      finish();
      reduced.removeEventListener("change", finish);
      window.removeEventListener("beforeprint", finish);
    };
  }, []);
}
