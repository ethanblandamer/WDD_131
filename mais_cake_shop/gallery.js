const cakes = [
    {
        name: "Gingerbread Man's Christmas",
        flavor: "Vanilla",
        description:
            "This cake was made for a christmas party.",
        image: "photos/candy.jpg",
        alt: "a cake with gigerbreadmen and candy on it"
    },
    {
        name: "Hungry Cow",
        flavor: "Vanilla",
        description:
            "This cow got a little to hungry and ate the cake brfore the party.",
        image: "photos/cow.jpg",
        alt: "a pink cake with a fondant cow eating it"
    },
    {
        name: "Little Farm Animals",
        flavor: "Chocolate and Vanilla",
        description:
            "These cupcakes where make for a little girl's birthday party.",
        image: "photos/cupcakes.jpg",
        alt: "cupcake decorated to look like farm animals"
    },
    {
        name: "Dinosaur Adventure",
        flavor: "Chocolate",
        description:
            "This cake was made for a little boy who really loves dinosaurs.",
        image: "photos/dino.jpg",
        alt: "a cake decorated with dinosaurs and a waterfall"
    },
    {
        name: "Millie's Puppy Dog",
        flavor: "Strawberry",
        description:
            "Millie really wanted a cake that looked just like her dog.",
        image: "photos/dog.jpg",
        alt: "a cake that looks like a dog"
    },
    {
        name: "Let's Go Fishing",
        flavor: "Vanilla",
        description:
            "This cake was for a boy that just wanted to go fishing for is birthday.",
        image: "photos/fish.jpg",
        alt: "a cake decorated like a fish jumping out of water"
    },
    {
        name: "Golden Year German Chocolate",
        flavor: "German Chocolate",
        description:
            `"I dont care what it looks like, I just want a german chocolate cake."`,
        image: "photos/german.jpg",
        alt: "a german chocolate cake"
    },
    {
        name: "Despicable Me - Gru",
        flavor: "Vanilla",
        description:
            "The boy this cake was made for really wanted to steal the moon.",
        image: "photos/gru.jpg",
        alt: "a cake of Gru from Despicable Me"
    },
    {
        name: `"Icecream" Cake`,
        flavor: "Strawberry and Vanilla",
        description:
            "This cake was for a little girl that didn't want an icecream cake, but she did.",
        image: "photos/icecream.jpg",
        alt: "a cake decorated like an icecream cone"
    },
    {
        name: "Minnie Mouse",
        flavor: "Strawberry",
        description:
            "This cake was for a disney adult.",
        image: "photos/mouse.jpg",
        alt: "a cake decorated like minnie mouse"
    },
    {
        name: "Smiling Disco",
        flavor: "Vanilla",
        description:
            "This cake was for a fun disco birthday party.",
        image: "photos/smile.jpg",
        alt: "a cake with smiling faces and a disco ball"
    },
    {
        name: "Big Green Combine",
        flavor: "Choclate",
        description:
            `The little boy who this cake was for said, "I want a combine."`,
        image: "photos/tractor.jpg",
        alt: "a cake that looks like a tractor"
    },
    {
        name: "Train down the Mountain",
        flavor: "Chocolate",
        description:
            "Chugga Chugga Choo Choo",
        image: "photos/train.jpg",
        alt: "a cake with a train on it"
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

displayCakes(cakes);