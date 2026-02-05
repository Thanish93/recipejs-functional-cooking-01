// ---------- Recipe Data ----------
const recipes = [
    { name: "Veg Biryani", type: "veg", time: 30 },
    { name: "Chicken Curry", type: "nonveg", time: 40 },
    { name: "Gulab Jamun", type: "dessert", time: 20 },
    { name: "Paneer Butter Masala", type: "veg", time: 35 },
    { name: "Fish Fry", type: "nonveg", time: 25 },
    { name: "Chocolate Cake", type: "dessert", time: 45 }
];

// ---------- Select Elements ----------
const container = document.getElementById("recipe-container");
const searchInput = document.getElementById("search-input");

// ---------- Display Recipes ----------
function displayRecipes(recipeList) {

    container.innerHTML = "";

    if (recipeList.length === 0) {
        container.innerHTML = "<p>No recipes found</p>";
        return;
    }

    recipeList.forEach(recipe => {

        const card = document.createElement("div");
        card.classList.add("recipe-card");

        card.innerHTML = `
            <h3>${recipe.name}</h3>
            <p><strong>Type:</strong> ${recipe.type}</p>
            <p><strong>Cooking Time:</strong> ${recipe.time} mi
