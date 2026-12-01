var recipes = [
  // ===== Recipe 1 =====
  {
    title: "Vegetable Curry",
    image: "./assets/images/image-1.jpg",
    rating: 4.6,
    reviews: 289,
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    difficulty: "Easy",
    category: "Asian",
    description:
      "Hearty vegetarian curry with coconut milk and fresh vegetables.",
    alert: true,
    alertTitle: "Extended Preparation Time",
    alertMessage:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbohydrates: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg",
    },
    tips: [
      "Add vegetables in order of cooking time needed.",
      "Adjust curry powder amount to taste.",
      "Use full-fat coconut milk for creamier curry.",
      "Add protein like tofu or paneer if desired.",
    ],
  },

  // ===== Recipe 2 =====
  {
    title: "Chicken Alfredo Pasta",
    image: "./assets/images/image-2.jpg",
    rating: 4.8,
    reviews: 425,
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "3 people",
    difficulty: "Medium",
    category: "Italian",
    description:
      "Creamy Alfredo pasta with grilled chicken and parmesan cheese.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "300g fettuccine pasta",
      "2 chicken breasts",
      "1 cup heavy cream",
      "1/2 cup parmesan cheese",
      "2 tablespoons butter",
      "3 cloves garlic",
      "Salt and black pepper",
      "1 tablespoon olive oil",
    ],
    instructions: [
      "Boil pasta in salted water until al dente.",
      "Season chicken with salt and black pepper.",
      "Heat olive oil in a pan and cook chicken until golden.",
      "Melt butter and sauté minced garlic.",
      "Add cream and parmesan cheese, stirring until creamy.",
      "Mix pasta and chicken with the sauce and serve.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "35g",
      carbohydrates: "55g",
      fat: "22g",
      fiber: "3g",
      sodium: "620mg",
    },
    tips: [
      "Reserve some pasta water for the sauce.",
      "Use freshly grated parmesan for better flavor.",
      "Avoid overheating the cream.",
      "Slice chicken into equal pieces for even cooking.",
    ],
  },

  // ===== Recipe 3 =====
  {
    title: "Grilled Salmon",
    image: "./assets/images/image-03.jpg",
    rating: 4.9,
    reviews: 512,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    difficulty: "Easy",
    category: "Healthy",
    description:
      "Fresh grilled salmon with lemon, herbs and roasted vegetables.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "2 salmon fillets",
      "1 lemon",
      "2 tablespoons olive oil",
      "2 cloves garlic",
      "1 teaspoon paprika",
      "Fresh parsley",
      "Salt and black pepper",
      "1 cup broccoli",
    ],
    instructions: [
      "Preheat the grill to medium-high heat.",
      "Season salmon with olive oil, garlic, paprika and salt.",
      "Place salmon on the grill skin-side down.",
      "Cook for 5-7 minutes on each side.",
      "Grill broccoli until tender.",
      "Serve with lemon juice and fresh parsley.",
    ],
    nutrition: {
      calories: "340 kcal",
      protein: "32g",
      carbohydrates: "8g",
      fat: "20g",
      fiber: "3g",
      sodium: "390mg",
    },
    tips: [
      "Choose fresh salmon fillets.",
      "Do not overcook the salmon.",
      "Add lemon juice just before serving.",
      "Let salmon rest for a few minutes.",
    ],
  },

  // ===== Recipe 4 =====
  {
    title: "Classic Beef Burger",
    image: "./assets/images/image-4.jpg",
    rating: 4.7,
    reviews: 638,
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "4 people",
    difficulty: "Medium",
    category: "American",
    description:
      "Juicy homemade beef burger with melted cheese and fresh toppings.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "500g ground beef",
      "4 burger buns",
      "4 cheddar cheese slices",
      "1 tomato, sliced",
      "1 onion, sliced",
      "Lettuce leaves",
      "4 tablespoons burger sauce",
      "Salt and black pepper",
    ],
    instructions: [
      "Divide ground beef into four equal portions.",
      "Shape each portion into a burger patty.",
      "Season both sides with salt and pepper.",
      "Cook patties in a hot pan for 4-5 minutes per side.",
      "Add cheddar cheese and allow it to melt.",
      "Toast buns and assemble burgers with fresh toppings.",
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbohydrates: "42g",
      fat: "34g",
      fiber: "3g",
      sodium: "780mg",
    },
    tips: [
      "Use ground beef with some fat for juicy burgers.",
      "Avoid pressing the patties while cooking.",
      "Toast burger buns before assembling.",
      "Add your favorite sauce before serving.",
    ],
  },

  // ===== Recipe 5 =====
  {
    title: "Margherita Pizza",
    image: "./assets/images/image-5.jpg",
    rating: 4.8,
    reviews: 756,
    prepTime: "25 min",
    cookTime: "20 min",
    servings: "2 people",
    difficulty: "Medium",
    category: "Italian",
    description:
      "Traditional Italian pizza with fresh tomatoes, mozzarella and basil.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "200g mozzarella cheese",
      "2 fresh tomatoes",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "1 teaspoon oregano",
      "Salt to taste",
    ],
    instructions: [
      "Preheat oven to 220°C.",
      "Roll out the pizza dough into a round shape.",
      "Spread tomato sauce evenly over the dough.",
      "Add mozzarella cheese and sliced tomatoes.",
      "Bake for 15-20 minutes until golden.",
      "Add fresh basil and olive oil before serving.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "21g",
      carbohydrates: "58g",
      fat: "18g",
      fiber: "4g",
      sodium: "590mg",
    },
    tips: [
      "Use a hot oven for a crispy crust.",
      "Do not overload the pizza with sauce.",
      "Use fresh mozzarella for better results.",
      "Add basil after baking to preserve its flavor.",
    ],
  },

  // ===== Recipe 6 =====
  {
    title: "Fresh Greek Salad",
    image: "./assets/images/image-6.jpg",
    rating: 4.5,
    reviews: 312,
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "3 people",
    difficulty: "Easy",
    category: "Mediterranean",
    description:
      "Refreshing Greek salad with cucumber, tomatoes, olives and feta cheese.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "2 cucumbers",
      "3 tomatoes",
      "1 red onion",
      "100g feta cheese",
      "1/2 cup black olives",
      "2 tablespoons olive oil",
      "1 tablespoon lemon juice",
      "1 teaspoon oregano",
    ],
    instructions: [
      "Wash all vegetables thoroughly.",
      "Cut cucumbers and tomatoes into chunks.",
      "Slice the red onion into thin rings.",
      "Combine vegetables and olives in a large bowl.",
      "Add feta cheese on top.",
      "Drizzle with olive oil, lemon juice and oregano.",
    ],
    nutrition: {
      calories: "220 kcal",
      protein: "8g",
      carbohydrates: "14g",
      fat: "16g",
      fiber: "4g",
      sodium: "510mg",
    },
    tips: [
      "Use ripe tomatoes for the best flavor.",
      "Keep vegetables refrigerated before serving.",
      "Add feta cheese just before serving.",
      "Use extra virgin olive oil for dressing.",
    ],
  },

  // ===== Recipe 7 =====
  {
    title: "Chocolate Brownies",
    image: "./assets/images/image-7.jpg",
    rating: 4.9,
    reviews: 892,
    prepTime: "15 min",
    cookTime: "30 min",
    servings: "8 people",
    difficulty: "Easy",
    category: "Dessert",
    description:
      "Rich and fudgy chocolate brownies with a soft and chewy center.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "200g dark chocolate",
      "150g butter",
      "1 cup sugar",
      "2 eggs",
      "3/4 cup flour",
      "1/4 cup cocoa powder",
      "1 teaspoon vanilla extract",
      "1/4 teaspoon salt",
    ],
    instructions: [
      "Preheat oven to 180°C.",
      "Melt chocolate and butter together.",
      "Whisk sugar, eggs and vanilla in a bowl.",
      "Add melted chocolate and mix well.",
      "Fold in flour, cocoa powder and salt.",
      "Bake for 25-30 minutes and allow to cool.",
    ],
    nutrition: {
      calories: "290 kcal",
      protein: "4g",
      carbohydrates: "35g",
      fat: "16g",
      fiber: "2g",
      sodium: "110mg",
    },
    tips: [
      "Use good-quality dark chocolate.",
      "Do not overmix the batter.",
      "Avoid overbaking for a fudgy center.",
      "Let brownies cool before cutting.",
    ],
  },

  // ===== Recipe 8 =====
  {
    title: "Chicken Tacos",
    image: "./assets/images/image-8.jpg",
    rating: 4.7,
    reviews: 467,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    difficulty: "Easy",
    category: "Mexican",
    description: "Flavorful chicken tacos with fresh salsa, avocado and lime.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "400g chicken breast",
      "8 small tortillas",
      "1 avocado",
      "1 tomato",
      "1 red onion",
      "1 teaspoon paprika",
      "1 teaspoon cumin",
      "Fresh lime juice",
    ],
    instructions: [
      "Cut chicken breast into small strips.",
      "Season chicken with paprika, cumin and salt.",
      "Cook chicken in a hot pan until fully cooked.",
      "Prepare salsa with tomatoes and onions.",
      "Warm tortillas in a dry pan.",
      "Fill tortillas with chicken, salsa and avocado.",
    ],
    nutrition: {
      calories: "390 kcal",
      protein: "29g",
      carbohydrates: "38g",
      fat: "13g",
      fiber: "6g",
      sodium: "450mg",
    },
    tips: [
      "Marinate chicken for extra flavor.",
      "Warm tortillas before filling them.",
      "Use fresh lime juice for a tangy taste.",
      "Add fresh cilantro if desired.",
    ],
  },

  // ===== Recipe 9 =====
  {
    title: "Creamy Mushroom Soup",
    image: "./assets/images/image-9.jpg",
    rating: 4.6,
    reviews: 278,
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    difficulty: "Easy",
    category: "European",
    description: "Smooth and creamy mushroom soup with garlic and fresh herbs.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "400g fresh mushrooms",
      "1 onion, chopped",
      "3 cloves garlic",
      "2 tablespoons butter",
      "2 cups vegetable broth",
      "1 cup heavy cream",
      "1 tablespoon flour",
      "Fresh thyme",
    ],
    instructions: [
      "Clean and slice the mushrooms.",
      "Melt butter in a large pot.",
      "Add onion and garlic and cook until soft.",
      "Add mushrooms and cook until golden.",
      "Pour in vegetable broth and simmer for 15 minutes.",
      "Add cream, stir gently and serve with fresh thyme.",
    ],
    nutrition: {
      calories: "260 kcal",
      protein: "7g",
      carbohydrates: "18g",
      fat: "19g",
      fiber: "3g",
      sodium: "520mg",
    },
    tips: [
      "Use a mix of mushroom varieties.",
      "Cook mushrooms until their moisture evaporates.",
      "Add cream at the end of cooking.",
      "Blend the soup for a smoother texture.",
    ],
  },

  // ===== Recipe 10 =====
  {
    title: "Berry Pancakes",
    image: "./assets/images/image-10.jpg",
    rating: 4.8,
    reviews: 591,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "4 people",
    difficulty: "Easy",
    category: "Breakfast",
    description:
      "Fluffy homemade pancakes topped with fresh berries and maple syrup.",
    alert: false,
    alertTitle: "",
    alertMessage: "",
    ingredients: [
      "1 cup all-purpose flour",
      "1 tablespoon sugar",
      "1 teaspoon baking powder",
      "1 egg",
      "3/4 cup milk",
      "2 tablespoons melted butter",
      "1/2 cup fresh strawberries",
      "1/2 cup blueberries",
    ],
    instructions: [
      "Mix flour, sugar and baking powder in a bowl.",
      "Whisk egg, milk and melted butter separately.",
      "Combine wet and dry ingredients gently.",
      "Heat a non-stick pan over medium heat.",
      "Pour batter into the pan and cook until bubbles appear.",
      "Flip pancakes and cook until golden. Serve with fresh berries.",
    ],
    nutrition: {
      calories: "310 kcal",
      protein: "9g",
      carbohydrates: "45g",
      fat: "11g",
      fiber: "3g",
      sodium: "320mg",
    },
    tips: [
      "Do not overmix the pancake batter.",
      "Let the batter rest for 5 minutes.",
      "Cook over medium heat.",
      "Add berries and maple syrup before serving.",
    ],
  },
];


var index = 0;

function displayRecipes() {
  var recipe = recipes[index];

  // Ingredients
  var ingredientsCartona = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsCartona += `
      <li class="d-flex align-items-center gap-2">
        <span class="num">${i + 1}</span>
        ${recipe.ingredients[i]}
      </li>
    `;
  }

  // Instructions
  var instructionsCartona = "";
  for (var i = 0; i < recipe.instructions.length; i++) {
    instructionsCartona += `
      <li class="d-flex align-items-center gap-3">
        <span class="num">${i + 1}</span>
        <p class="mb-0">${recipe.instructions[i]}</p>
      </li>
    `;
  }

  // Tips
  var tipsCartona = "";
  for (var i = 0; i < recipe.tips.length; i++) {
    tipsCartona += `
      <li class="d-flex align-items-center gap-3">
        <i class="fas fa-check-circle"></i>
        <p class="mb-0">${recipe.tips[i]}</p>
      </li>
    `;
  }

  // Nutrition
  var nutrition = recipe.nutrition;

  var cartoona = `
    <section class="recipe-section py-5">
      <div class="container">
        <div class="recipe-card">
          <div class="row g-0">

            <!-- Image -->
            <div class="col-12 col-lg-4">
              <div class="recipe-img position-relative h-100">
                <img
                  src="${recipe.image}"
                  alt="${recipe.title}"
                  class="w-100 h-100"
                />

                <!-- Rating -->
                <div class="rating-badge position-absolute">
                  <i class="fas fa-star"></i>
                  <span class="fw-bold">${recipe.rating}</span>
                  <small>(${recipe.reviews} reviews)</small>
                </div>

                <!-- Recipe Stats -->
                <div class="recipe-stats position-absolute d-flex justify-content-around">

                  <div class="stat text-center">
                    <i class="fas fa-clock fs-4 one"></i>
                    <p class="mb-0">Prep Time</p>
                    <h6 class="fw-bold">${recipe.prepTime}</h6>
                  </div>

                  <div class="stat text-center">
                    <i class="fas fa-fire-burner fs-4 two"></i>
                    <p class="mb-0">Cook Time</p>
                    <h6 class="fw-bold">${recipe.cookTime}</h6>
                  </div>

                  <div class="stat text-center">
                    <i class="fas fa-users fs-4 three"></i>
                    <p class="mb-0">Servings</p>
                    <h6 class="fw-bold">${recipe.servings}</h6>
                  </div>

                </div>
              </div>
            </div>

            <!-- Content -->
            <div class="col-12 col-lg-8">
              <div class="recipe-content p-5">

                <!-- Tags -->
                <div class="recipe-tags d-flex gap-3 mb-3">
                  <span class="tag-easy">${recipe.difficulty}</span>
                  <span class="tag-asian">${recipe.category}</span>
                </div>

                <!-- Title & Actions -->
                <div class="titel d-flex justify-content-between align-items-start">
                  <h2>${recipe.title}</h2>

                  <div class="recipe-actions d-flex gap-2">
                    <button type="button" aria-label="Save recipe">
                      <i class="fas fa-bookmark"></i>
                    </button>

                    <button type="button" aria-label="Share recipe">
                      <i class="fas fa-share-alt"></i>
                    </button>
                  </div>
                </div>

                <!-- Description -->
                <p class="recipe-desc">
                  ${recipe.description}
                </p>

                <!-- Alert -->
                ${
                  recipe.alert
                    ? `
                      <div class="prep-alert d-flex gap-3 align-items-center mb-5" role="alert">
                        <i class="fas fa-exclamation-triangle"></i>
                        <div>
                          <h6>${recipe.alertTitle}</h6>
                          <p>${recipe.alertMessage}</p>
                        </div>
                      </div>
                    `
                    : ""
                }

                <!-- Tabs -->
                <ul class="nav nav-tabs recipe-tabs" id="recipeTabs" role="tablist">

                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link active"
                      id="ingredients-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#ingredients"
                      type="button"
                      role="tab"
                      aria-controls="ingredients"
                      aria-selected="true"
                    >
                      <i class="fas fa-tasks"></i> Ingredients
                    </button>
                  </li>

                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link"
                      id="instructions-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#instructions"
                      type="button"
                      role="tab"
                      aria-controls="instructions"
                      aria-selected="false"
                    >
                      <i class="fas fa-book-open"></i> Instructions
                    </button>
                  </li>

                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link"
                      id="nutrition-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#nutrition"
                      type="button"
                      role="tab"
                      aria-controls="nutrition"
                      aria-selected="false"
                    >
                      <i class="fas fa-chart-pie"></i> Nutrition
                    </button>
                  </li>

                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link"
                      id="tips-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#tips"
                      type="button"
                      role="tab"
                      aria-controls="tips"
                      aria-selected="false"
                    >
                      <i class="fas fa-lightbulb"></i> Chef's Tips
                    </button>
                  </li>

                </ul>

                <!-- Tab Content -->
                <div class="tab-content recipe-tab-content">

                  <!-- Ingredients -->
                  <div
                    class="tab-pane fade show active"
                    id="ingredients"
                    role="tabpanel"
                    aria-labelledby="ingredients-tab"
                    tabindex="0"
                  >
                    <ul class="ingredients-list list-unstyled">
                      ${ingredientsCartona}
                    </ul>
                  </div>

                  <!-- Instructions -->
                  <div
                    class="tab-pane fade"
                    id="instructions"
                    role="tabpanel"
                    aria-labelledby="instructions-tab"
                    tabindex="0"
                  >
                    <ol class="steps-list list-unstyled">
                      ${instructionsCartona}
                    </ol>
                  </div>

                  <!-- Nutrition -->
                  <div
                    class="tab-pane fade"
                    id="nutrition"
                    role="tabpanel"
                    aria-labelledby="nutrition-tab"
                    tabindex="0"
                  >
                    <div class="row g-3">

                      <div class="col-6">
                        <div class="nutrition-item d-flex align-items-center gap-3">
                          <span class="icon">
                            <i class="fas fa-fire"></i>
                          </span>
                          <span class="label">Calories</span>
                          <strong class="ms-auto">${nutrition.calories}</strong>
                        </div>
                      </div>

                      <div class="col-6">
                        <div class="nutrition-item d-flex align-items-center gap-3">
                          <span class="icon">
                            <i class="fas fa-dumbbell"></i>
                          </span>
                          <span class="label">Protein</span>
                          <strong class="ms-auto">${nutrition.protein}</strong>
                        </div>
                      </div>

                      <div class="col-6">
                        <div class="nutrition-item d-flex align-items-center gap-3">
                          <span class="icon">
                            <i class="fas fa-bread-slice"></i>
                          </span>
                          <span class="label">Carbohydrates</span>
                          <strong class="ms-auto">${nutrition.carbohydrates}</strong>
                        </div>
                      </div>

                      <div class="col-6">
                        <div class="nutrition-item d-flex align-items-center gap-3">
                          <span class="icon">
                            <i class="fas fa-tint"></i>
                          </span>
                          <span class="label">Fat</span>
                          <strong class="ms-auto">${nutrition.fat}</strong>
                        </div>
                      </div>

                      <div class="col-6">
                        <div class="nutrition-item d-flex align-items-center gap-3">
                          <span class="icon">
                            <i class="fas fa-seedling"></i>
                          </span>
                          <span class="label">Fiber</span>
                          <strong class="ms-auto">${nutrition.fiber}</strong>
                        </div>
                      </div>

                      <div class="col-6">
                        <div class="nutrition-item d-flex align-items-center gap-3">
                          <span class="icon">
                            <i class="fas fa-cube"></i>
                          </span>
                          <span class="label">Sodium</span>
                          <strong class="ms-auto">${nutrition.sodium}</strong>
                        </div>
                      </div>

                    </div>
                  </div>

                  <!-- Chef's Tips -->
                  <div
                    class="tab-pane fade"
                    id="tips"
                    role="tabpanel"
                    aria-labelledby="tips-tab"
                    tabindex="0"
                  >
                    <ul class="tips-list list-unstyled">
                      ${tipsCartona}
                    </ul>
                  </div>

                </div>

                <!-- Try Another Recipe -->
                <button
                  class="btn recipe-btn mt-3"
                  type="button"
                  onclick="changeRecipe()"
                >
                  <i class="fas fa-rotate"></i>
                  Try Another Recipe
                </button>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  `;

  document.getElementById("recipesContainer").innerHTML = cartoona;
}

// Change Recipe
function changeRecipe() {
  index++;

  if (index === recipes.length) {
    index = 0;
  }

  displayRecipes();
}

// Display First Recipe
displayRecipes();
