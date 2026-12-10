import { random, range } from "../utils.js";

const btn = document.querySelector(".particleButton");

const FADE_DURATION = 1000;

btn.addEventListener("click", () => {
  btn.classList.toggle("liked");

  if (!btn.classList.contains("liked")) {
    return;
  }

  const particles = [];

  range(5).forEach(() => {
    const particle = document.createElement("span");
    particle.classList.add("particle");

    particle.style.top = random(0, 100) + "%";
    particle.style.left = random(0, 100) + "%";

    particle.style.animationDuration = FADE_DURATION + "ms";

    btn.appendChild(particle);

    particles.push(particle);
  });

  window.setTimeout(() => {
    particles.forEach((particle) => {
      particle.remove();
    });
  }, FADE_DURATION + 200);
});
