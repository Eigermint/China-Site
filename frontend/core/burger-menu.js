const header = document.querySelector(".header");
const burger = header.querySelector(".burger-menu");
const burgerIcon = document.querySelector(".burger-menu__icon");

burger.addEventListener("click", () => {
  header.classList.toggle("header--mobile");

  if (header.classList.contains("header--mobile")) {
    burgerIcon.src = "./images/close-burger.svg";
  } else {
    burgerIcon.src = "./images/burger.svg";
  }
});
