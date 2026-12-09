const shimmerButton = document.querySelector(".shimmer-button");

const SHIMMER_DURATION_MS = 1000;
const SHIMMER_REMOVAL_DELAY_MS = 200;

function playShimmer() {
  const shimmerOverlay = document.createElement("span");
  shimmerOverlay.classList.add("shimmer");
  shimmerOverlay.style.animationDuration = `${SHIMMER_DURATION_MS}ms`;
  shimmerButton.appendChild(shimmerOverlay);

  setTimeout(() => {
    shimmerOverlay.remove();
  }, SHIMMER_DURATION_MS + SHIMMER_REMOVAL_DELAY_MS);
}

shimmerButton.addEventListener("mouseenter", playShimmer);
shimmerButton.addEventListener("focus", playShimmer);

/*
  DOM manipulation cheatsheet:

  - Set an inline style:
    `element.style.backgroundColor = "white";`
  - Destroy an element:
    `element.remove();`
*/
