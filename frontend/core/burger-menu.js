const burger = document.querySelector(".burger__button");
const burgerIcon = document.querySelector(".burger__icon");
const menu = document.querySelector("#header-menu");

if (!burger || !menu || !burgerIcon)
  throw new Error("Классы burger или menu не найдены");

const menuLinks = menu.querySelectorAll("a");

if (menuLinks.length === 0) throw new Error("Ссылки не найдены");

burger.setAttribute("aria-label", "Открыть меню");
burger.setAttribute("aria-expanded", "false");

burger.addEventListener("click", (event) => {
  event.stopPropagation();

  const isOpen = menu.classList.contains("menu-open");

  if (isOpen) {
    menu.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
    burgerIcon.setAttribute("src", "./images/burger.svg");
  } else {
    menu.classList.add("menu-open");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Закрыть меню");
    burgerIcon.setAttribute("src", "./images/close-burger.svg");
  }
});

document.addEventListener("click", (event) => {
  if (!menu.classList.contains("menu-open")) return;

  const clickedLink = event.target.closest("a");
  const clickedInsideMenu = menu.contains(event.target);

  if ((clickedLink && clickedInsideMenu) || !clickedInsideMenu) {
    menu.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
    burgerIcon.setAttribute("src", "./images/burger.svg");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!menu.classList.contains("menu-open")) return;

  menu.classList.remove("menu-open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Открыть меню");
  burgerIcon.setAttribute("src", "./images/burger.svg");
});
