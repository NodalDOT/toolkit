import { random, range } from "../utils.js";

const btn = document.querySelector(".particleButton");

const FADE_DURATION = 1000;
const MIN_DISTANCE = 32;
const MAX_DISTANCE = 48;

btn.addEventListener("click", () => {
  btn.classList.toggle("liked");

  const isLiked = btn.classList.contains("liked");
  if (!isLiked) {
    return;
  }

  const particles = [];

  range(5).forEach(() => {
    const particle = document.createElement("span");
    particle.classList.add("particle");

    const angle = random(0, 359);
    const distance = random(MIN_DISTANCE, MAX_DISTANCE);

    particle.style.setProperty("--angle", `${angle}deg`);
    particle.style.setProperty("--distance", `${distance}px`);

    particle.style.setProperty("--fade-duration", FADE_DURATION + "ms");

    btn.appendChild(particle);

    particles.push(particle);
  });

  window.setTimeout(() => {
    particles.forEach((particle) => {
      particle.remove();
    });
  }, FADE_DURATION + 200);
});
