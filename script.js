const body = document.body;
const gradientValue = document.querySelector(".gradient__value");
const btnChangeColor = document.querySelector(".gradient__btn--color");
const btnChangeAnimation = document.querySelector(".gradient__btn--animation");

btnChangeColor.addEventListener("click", function () {
  const newGradient = `linear-gradient(${getRandomDegree()}, ${getRandomHexColor()} 0%, ${getRandomHexColor()} 100%)`;
  body.style.backgroundImage = newGradient;
  gradientValue.textContent = newGradient;
});

function getRandomDegree() {
  const degrees = ["45deg", "90deg", "135deg", "180deg"];
  const i = Math.floor(Math.random() * degrees.length);
  return degrees[i];
}

function getRandomHexColor() {
  const hexValues = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
  ];
  let color = "#";
  for (let i = 0; i < 6; i++) {
    const randomNum = Math.floor(Math.random() * hexValues.length);
    color += hexValues[randomNum];
  }
  return color;
}

let animationState = true;
btnChangeAnimation.addEventListener("click", function () {
  if (animationState) {
    btnChangeAnimation.textContent = "Start Animation";
    body.style.backgroundSize = "100% 100%";
    animationState = false;
  } else {
    btnChangeAnimation.textContent = "Stop Animation";
    body.style.backgroundSize = "400% 400%";
    animationState = true;
  }
});
