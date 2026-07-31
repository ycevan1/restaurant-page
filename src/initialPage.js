// function to load the resturant main page
function loadInitialPage() {
    // select the DOM container element that contains page content
    const contentContainer = document.querySelector("#content");
    
    // create all necessary elements that will go on the page DOM
    const titleContainer = document.createElement("div");
    const resturantName = document.createElement("h1");
    const aboutContainer = document.createElement("div");
    const aboutTitle = document.createElement("h2");
    const aboutDescription = document.createElement("p");

    // fill the elements with necessary content
    resturantName.textContent = "Slurpy Noodles";
    aboutTitle.textContent = "About Us";
    aboutDescription.textContent = "Here at Slurpy Noodles, we aim to give each and every one of our guests not only an amazing tasting experience, but an unforgetable dining experience as well.";

    // give elements the proper ids
    titleContainer.id = "title-container";
    aboutContainer.id = "about-section";

    // assemble elemements to the DOM
    titleContainer.appendChild(resturantName);
    aboutContainer.appendChild(aboutTitle);
    aboutContainer.appendChild(aboutDescription);

    contentContainer.appendChild(titleContainer);
    contentContainer.appendChild(aboutContainer);
}

export { loadInitialPage };