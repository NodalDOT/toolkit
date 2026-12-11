import { random, range } from "../utils.js";

const SPAWN_INTERVAL_MS = 300;
const FLAME_DURATION_MS = 600;
const CLEANUP_DELAY_MS = 200;

const COLORS = [
  "hsl(35deg 100% 50%)",
  "hsl(40deg 100% 50%)",
  "hsl(45deg 100% 60%)",
  "hsl(50deg 100% 65%)",
];

const wrapper = document.querySelector(".rocketWrapper");

window.setInterval(() => {
  const particles = range(5).map(() => {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.backgroundColor = COLORS[random(0, COLORS.length - 1)];

    const angle = random(55, 120);
    const distance = random(20, 50);
    const [x, y] = convertPolarToCartesian(angle, distance);
    particle.style.setProperty("--x", `${x}px`);
    particle.style.setProperty("--y", `${y}px`);
    particle.style.setProperty("--flame-duration", `${FLAME_DURATION_MS}ms`);
    wrapper.appendChild(particle);
    return particle;
  });

  window.setTimeout(() => {
    particles.forEach((particle) => particle.remove());
  }, FLAME_DURATION_MS + CLEANUP_DELAY_MS);
}, SPAWN_INTERVAL_MS);

const convertPolarToCartesian = (angle, distance) => {
  const angleInRadians = convertDegreesToRadians(angle);
  const x = Math.cos(angleInRadians) * distance;
  const y = Math.sin(angleInRadians) * distance;

  return [x, y];
};

const convertDegreesToRadians = (angle) => (angle * Math.PI) / 180;
