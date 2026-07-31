function loadMenuPage() {
    const contentContainer = document.querySelector("#content");

    const menuTitle = document.createElement("h1");

    menuTitle.textContent = "Mouth Watering Menu";

    contentContainer.appendChild(menuTitle);
}

export { loadMenuPage };