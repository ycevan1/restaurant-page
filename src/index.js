import "./styles.css";
import { loadInitialPage } from "./initialPage.js";
import { loadMenuPage } from "./menu.js";
import { loadAboutPage } from "./about.js";

// alert("Welcome.");

// map every button's dataset value to it's corresponding function to build the page
const pages = {
    home: loadInitialPage,
    menu: loadMenuPage,
    about: loadAboutPage,
}

// select the DOM container element that contains page content
const contentContainer = document.querySelector("#content");

// select the DOM buttom elements of the navbar
const navButtons = document.querySelectorAll(".nav-button");
navButtons.forEach((button) => {
    button.addEventListener("click", () => {
        setActiveButton(button);
        contentContainer.textContent = "";
        const page = button.dataset.page;
        pages[page]();

    });
});

function setActiveButton(button) {
    navButtons.forEach((button) => {
        button.classList.remove("page-active");
    });
    button.classList.add("page-active");
}

// default behavior should be to display the home page
loadInitialPage();