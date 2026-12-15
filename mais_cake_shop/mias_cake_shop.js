// =========================
// Cake Carousel
// =========================

const slides = document.querySelectorAll(".carousel__slide");
const dots = document.querySelectorAll(".carousel__dot");
const previousButton = document.querySelector(
    '[data-carousel="previous"]'
);
const nextButton = document.querySelector(
    '[data-carousel="next"]'
);

let currentSlide = 0;

function showSlide(slideNumber) {
    if (slides.length === 0) {
        return;
    }

    if (slideNumber >= slides.length) {
        currentSlide = 0;
    } else if (slideNumber < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = slideNumber;
    }

    slides.forEach((slide, index) => {
        slide.classList.toggle(
            "carousel__slide--active",
            index === currentSlide
        );
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            "carousel__dot--active",
            index === currentSlide
        );
    });
}

if (previousButton) {
    previousButton.addEventListener("click", () => {
        showSlide(currentSlide - 1);
    });
}

if (nextButton) {
    nextButton.addEventListener("click", () => {
        showSlide(currentSlide + 1);
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
    });
});

// Automatically changes the slide every 3.5 seconds
let carouselTimer;

function startCarousel() {
    if (slides.length > 1) {
        carouselTimer = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 3500);
    }
}

function stopCarousel() {
    clearInterval(carouselTimer);
}

const carousel = document.querySelector(".carousel");

if (carousel) {
    carousel.addEventListener("mouseenter", stopCarousel);
    carousel.addEventListener("mouseleave", startCarousel);
    carousel.addEventListener("focusin", stopCarousel);
    carousel.addEventListener("focusout", startCarousel);

    startCarousel();
}

showSlide(0);


// =========================
// Order Form
// =========================

const orderForm = document.querySelector("#cake-order-form");
const pickupDate = document.querySelector("#pickup-date");
const formMessage = document.querySelector("#form-message");

function getDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

const minimumPickupDate = new Date();
minimumPickupDate.setDate(minimumPickupDate.getDate() + 7);

const minimumDateString = getDateString(minimumPickupDate);

if (pickupDate) {
    pickupDate.min = minimumDateString;

    pickupDate.addEventListener("change", () => {
        if (pickupDate.value < minimumDateString) {
            pickupDate.setCustomValidity(
                "Pickup dates must be at least one week from today."
            );
        } else {
            pickupDate.setCustomValidity("");
        }
    });
}

if (orderForm) {
    orderForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!orderForm.checkValidity()) {
            orderForm.reportValidity();
            return;
        }

        const customerName =
            document.querySelector("#customer-name").value;

        formMessage.textContent =
            `Thank you, ${customerName}! Your cake request has been submitted.`;

        formMessage.classList.add("form-message--success");

        orderForm.reset();
    });
}