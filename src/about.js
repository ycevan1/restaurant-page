function loadAboutPage() {
    const contentContainer = document.querySelector("#content");

    const aboutTitle = document.createElement("h1");

    aboutTitle.textContent = "About Us";

    contentContainer.appendChild(aboutTitle);
}

export { loadAboutPage };