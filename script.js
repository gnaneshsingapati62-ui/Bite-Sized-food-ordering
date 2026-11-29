// SEARCH RESTAURANTS
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const restaurantCards = document.querySelectorAll(".restaurant-card");

function searchRestaurants() {
    const searchText = searchInput.value.toLowerCase();

    restaurantCards.forEach(function (card) {
        const restaurantName = card.innerText.toLowerCase();

        if (restaurantName.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

searchBtn.addEventListener("click", searchRestaurants);

searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        searchRestaurants();
    }
});

// ORDER BUTTONS
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const restaurantName =
            button.closest(".restaurant-card").querySelector("h3").innerText;

        alert("Thank you! You selected " + restaurantName + ".");
    });
});

// CATEGORY HOVER / CLICK
const categories = document.querySelectorAll(".category");

categories.forEach(function (category) {
    category.addEventListener("click", function () {
        searchInput.value = category.innerText
            .replace(/[^\w\s]/g, "")
            .trim();

        searchRestaurants();
    });
});

// CART BUTTON
document.querySelector(".cart-btn").addEventListener("click", function () {
    alert("Your cart is currently empty!");
});
// Responsive Bite-Sized website

