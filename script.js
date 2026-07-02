const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const recipesContainer = document.getElementById("recipes");
const favoritesContainer = document.getElementById("favorites");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// Save favorites
function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

// Render recipe card
function createCard(meal, isFavorite = false) {
  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
    <h3>${meal.strMeal}</h3>
    <p>${meal.strCategory}</p>
    <button class="${isFavorite ? "remove" : ""}">
      ${isFavorite ? "Remove" : "Add to Favorites"}
    </button>
  `;

  div.querySelector("button").addEventListener("click", () => {
    if (isFavorite) {
      favorites = favorites.filter(f => f.idMeal !== meal.idMeal);
    } else {
      favorites.push(meal);
    }
    saveFavorites();
    renderFavorites();
  });

  return div;
}

// Render search results
function renderRecipes(meals) {
  recipesContainer.innerHTML = "";
  if (!meals) return;

  meals.forEach(meal => {
    recipesContainer.appendChild(createCard(meal));
  });
}

// Render favorites
function renderFavorites() {
  favoritesContainer.innerHTML = "";
  favorites.forEach(meal => {
    favoritesContainer.appendChild(createCard(meal, true));
  });
}

// Search handler
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const query = input.value.trim();
  if (!query) return;

  recipesContainer.innerHTML = "Loading...";

  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );
  const data = await res.json();

  renderRecipes(data.meals);
});

// Initial load
renderFavorites();