import { random, range } from "../like-button/utils";
const btn = document.querySelector(".particleButton");
const starryNight = document.querySelector('.starry-night')

const STARS_COUNT = 10

btn.addEventListener("click", () => {
  range(STARS_COUNT).forEach(() => {
    const star = document.createElement('span')

    star.classList.add('star')
    star.innerHTML = '⭐'

    star.style.top = random(0, 100) + '%'
    star.style.left = random(0, 100) + '%'

    starryNight.appendChild(star)

  })

});
