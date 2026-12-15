const cakes = [
    {
        name: "Gingerbread Man's Christmas",
        flavor: "Vanilla",
        description:
            "",
        image: "photos/candy.jpg",
        alt: ""
    },
    {
        name: "Hungry Cow",
        flavor: "Vanilla",
        description:
            "",
        image: "photos/cow.jpg",
        alt: ""
    },
    {
        name: "Little Farm Animals",
        flavor: "Chocolate and Vanilla",
        description:
            "",
        image: "photos/cupcakes.jpg",
        alt: ""
    },
    {
        name: "Dinosaur Adventure",
        flavor: "Chocolate",
        description:
            "",
        image: "photos/dino.jpg",
        alt: ""
    },
    {
        name: "Millie's Puppy Dog",
        flavor: "Strawberry",
        description:
            "",
        image: "photos/dog.jpg",
        alt: ""
    },
    {
        name: "Let's Go Fishing",
        flavor: "Vanilla",
        description:
            "",
        image: "photos/fish.jpg",
        alt: ""
    },
    {
        name: "Golden Year German Chocolate",
        flavor: "German Chocolate",
        description:
            "",
        image: "photos/german.jpg",
        alt: ""
    },
    {
        name: "Despicable Me - Gru",
        flavor: "Vanilla",
        description:
            "",
        image: "photos/gru.jpg",
        alt: ""
    },
    {
        name: `"Icecream" Cake`,
        flavor: "Strawberry and Vanilla",
        description:
            "",
        image: "photos/icecream.jpg",
        alt: ""
    },
    {
        name: "Minnie Mouse",
        flavor: "Strawberry",
        description:
            "",
        image: "photos/mouse.jpg",
        alt: ""
    },
    {
        name: "Smiling Disco",
        flavor: "Vanilla",
        description:
            "",
        image: "photos/smile.jpg",
        alt: ""
    },
    {
        name: "Big Green Tractor",
        flavor: "Choclate",
        description:
            "",
        image: "photos/tractor.jpg",
        alt: ""
    },
    {
        name: "Train down the Mountain",
        flavor: "Chocolate",
        description:
            "",
        image: "photos/train.jpg",
        alt: ""
    },

];

const galleryContainer = document.querySelector("#gallery-container");
const searchForm = document.querySelector("#cake-search-form");
const searchInput = document.querySelector("#cake-search");
const resultCount = document.querySelector("#result-count");
const noResults = document.querySelector("#no-results");

function displayCakes(cakeList) {
    galleryContainer.innerHTML = "";

    cakeList.forEach((cake) => {
        const cakeCard = document.createElement("article");

        cakeCard.classList.add("cake-card");

        cakeCard.innerHTML = `
            <img
                src="${cake.image}"
                alt="${cake.alt}"
                class="cake-card__image"
            >

            <div class="cake-card__content">
                <h2>${cake.name}</h2>

                <p class="cake-card__flavor">
                    ${cake.flavor}
                </p>

                <p class="cake-card__description">
                    ${cake.description}
                </p>
            </div>
        `;

        galleryContainer.appendChild(cakeCard);
    });

    if (cakeList.length === 0) {
        noResults.hidden = false;
        resultCount.textContent = "No cakes found";
    } else {
        noResults.hidden = true;

        resultCount.textContent =
            cakeList.length === cakes.length
                ? "Showing all cakes"
                : `Showing ${cakeList.length} cake${
                      cakeList.length === 1 ? "" : "s"
                  }`;
    }
}

function searchCakes(searchTerm) {
    const searchValue = searchTerm.trim().toLowerCase();

    const matchingCakes = cakes.filter((cake) => {
        const cakeName = cake.name.toLowerCase();
        const cakeFlavor = cake.flavor.toLowerCase();

        return (
            cakeName.includes(searchValue) ||
            cakeFlavor.includes(searchValue)
        );
    });

    displayCakes(matchingCakes);
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    searchCakes(searchInput.value);
});

searchInput.addEventListener("input", () => {
    searchCakes(searchInput.value);
});

displayCakes(cakes);