import { random } from "../utils.js";

const emojiWrapper = document.querySelector(".emojiWrapper");
const EMOJIS = ["🎉", "👍", "☕", "🎊", "💸"];
const SPAWN_INTERVAL = 200;
const CLEANUP_DELAY = 200;

window.setInterval(() => {
  const emoji = document.createElement("span");
  const duration = random(1000, 2000);

  emoji.classList.add("emoji");
  emoji.textContent = EMOJIS[random(0, EMOJIS.length - 1)];
  emoji.style.left = `${random(0, 100)}%`;
  emoji.style.animationDuration = `${duration}ms`;
  emojiWrapper.append(emoji);

  window.setTimeout(() => {
    emoji.remove();
  }, duration + CLEANUP_DELAY);
}, SPAWN_INTERVAL);
