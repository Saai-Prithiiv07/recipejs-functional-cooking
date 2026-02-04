// Recipe Data
const recipes = [
  {
    id: 1,
    title: "Garlic Butter Pasta",
    time: 25,
    difficulty: "easy",
    description: "A quick and flavorful pasta with garlic butter sauce.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Veggie Stir Fry",
    time: 20,
    difficulty: "easy",
    description: "Healthy mixed vegetables tossed in a light soy sauce.",
    category: "salad"
  },
  {
    id: 3,
    title: "Chicken Curry",
    time: 60,
    difficulty: "medium",
    description: "Classic Indian-style chicken curry with spices.",
    category: "curry"
  },
  {
    id: 4,
    title: "Paneer Butter Masala",
    time: 55,
    difficulty: "medium",
    description: "Rich and creamy paneer dish loved by all.",
    category: "curry"
  },
  {
    id: 5,
    title: "Beef Bourguignon",
    time: 120,
    difficulty: "hard",
    description: "Slow-cooked French beef stew with red wine.",
    category: "main"
  },
  {
    id: 6,
    title: "Lasagna",
    time: 90,
    difficulty: "hard",
    description: "Layered pasta with cheese, sauce, and vegetables.",
    category: "pasta"
  },
  {
    id: 7,
    title: "Greek Salad",
    time: 15,
    difficulty: "easy",
    description: "Fresh salad with olives, feta, and vegetables.",
    category: "salad"
  },
  {
    id: 8,
    title: "Ramen Bowl",
    time: 45,
    difficulty: "medium",
    description: "Japanese-style noodle soup with rich broth.",
    category: "noodles"
  }
];

// DOM Selection
const recipeContainer = document.querySelector("#recipe-container");

// Create Recipe Card
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// Render Recipes
const renderRecipes = (recipeList) => {
  const recipeHTML = recipeList
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipeHTML;
};

// Initialize App
renderRecipes(recipes);
