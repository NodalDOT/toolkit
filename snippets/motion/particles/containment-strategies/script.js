const demo = document.querySelector(".containment-demo");

for (const slider of demo.querySelectorAll('input[type="range"]')) {
  const readout = slider.labels[0].querySelector("span");
  const unit = slider.name === "size" ? "px" : "%";

  function updatePosition() {
    const displayValue = `${slider.value}${unit}`;
    demo.style.setProperty(`--${slider.name}`, slider.value);
    if (slider.name !== "size") {
      const position = slider.valueAsNumber;
      demo.style.setProperty(
        `--grid-${slider.name}`,
        `${position}fr auto ${100 - position}fr`,
      );
    }
    readout.textContent = displayValue;
    slider.setAttribute("aria-valuetext", displayValue);
  }

  slider.addEventListener("input", updatePosition);
  updatePosition();
}
