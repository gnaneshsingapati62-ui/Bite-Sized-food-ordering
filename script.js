const cards = [...document.querySelectorAll(".restaurant-card")];
const categoryButtons = [...document.querySelectorAll(".category-chip")];
const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector("#search");
const grid = document.querySelector("#restaurant-grid");
const emptyState = document.querySelector("#empty-state");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

let activeCategory = "all";

function filterRestaurants() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesCategory =
      activeCategory === "all" ||
      card.dataset.category === activeCategory;

    const searchText = [
      card.dataset.name,
      card.dataset.category,
      card.dataset.search,
      card.querySelector(".cuisine").textContent
    ].join(" ").toLowerCase();

    const visible = matchesCategory && (!query || searchText.includes(query));

    card.hidden = !visible;
    if (visible) visibleCount++;
  });

  emptyState.hidden = visibleCount > 0;
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    categoryButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    filterRestaurants();
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterRestaurants();

  document.querySelector("#restaurants").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

document.querySelectorAll("[data-search]").forEach((link) => {
  link.addEventListener("click", () => {
    searchInput.value = link.dataset.search;
    filterRestaurants();
  });
});

searchInput.addEventListener("input", filterRestaurants);

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.getAttribute("aria-pressed") === "true";
    const restaurant = button.closest(".restaurant-card").dataset.name;

    button.setAttribute("aria-pressed", String(!saved));
    button.textContent = saved ? "♡" : "♥";
    button.setAttribute(
      "aria-label",
      `${saved ? "Save" : "Unsave"} ${restaurant}`
    );
  });
});

document.querySelector("#sort-button").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isSorted = button.dataset.sorted === "true";
  const orderedCards = [...cards].sort(
    (a, b) => Number(b.dataset.rating) - Number(a.dataset.rating)
  );

  if (isSorted) orderedCards.reverse();
  orderedCards.forEach((card) => grid.append(card));

  button.dataset.sorted = String(!isSorted);
  button.innerHTML = isSorted
    ? 'Most loved <span aria-hidden="true">⌄</span>'
    : 'Top rated <span aria-hidden="true">⌄</span>';
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  mainNav.classList.toggle("open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

document.querySelector("#browse-more").addEventListener("click", () => {
  activeCategory = "all";
  searchInput.value = "";

  categoryButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.category === "all");
  });

  filterRestaurants();

  document.querySelector("#restaurants").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});