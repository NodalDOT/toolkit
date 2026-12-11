import { random, range } from "../utils.js";

const sparkleUrl = new URL("./wand-sparkle.svg", import.meta.url).href;
const FADE_DURATION_MS = 800;
const CLEANUP_DELAY_MS = 200;

window.addEventListener("click", (event) => {
  const x = event.clientX;
  const y = event.clientY;

  const particles = range(5).map(() => {
    const particle = document.createElement("img");

    particle.setAttribute("alt", "");
    particle.setAttribute("src", sparkleUrl);
    particle.classList.add("star");

    const angle = random(205, 245);
    const distance = random(30, 48);
    const rotation = random(-45, 45);
    const [xTo, yTo] = convertPolarToCartesian(angle, distance);
    particle.style.top = `${y}px`;
    particle.style.left = `${x}px`;
    particle.style.setProperty("--x", `${xTo}px`);
    particle.style.setProperty("--y", `${yTo}px`);
    particle.style.setProperty("--rotation", `${rotation}deg`);
    particle.style.setProperty("--fade-duration", `${FADE_DURATION_MS}ms`);
    document.body.appendChild(particle);
    return particle;
  });

  setTimeout(() => {
    particles.forEach((particle) => particle.remove());
  }, FADE_DURATION_MS + CLEANUP_DELAY_MS);
});

const convertPolarToCartesian = (angle, distance) => {
  const angleInRadians = convertDegreesToRadians(angle);
  const x = Math.cos(angleInRadians) * distance;
  const y = Math.sin(angleInRadians) * distance;

  return [x, y];
};

const convertDegreesToRadians = (angle) => (angle * Math.PI) / 180;
