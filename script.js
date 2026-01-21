const recipes = [
  {
    id: 1,
    title: "Vištiena su salotom",
    photo:
      "https://www.themediterraneandish.com/wp-content/uploads/2021/03/Greek-chicken-salad-recipe-6.jpg",
    ingredients: {
      "Vištiena (g)": 250,
      "Salotos (g)": 100,
      "Agurkas (vnt.)": 1,
    },
    description:
      "Šias salotas galima patiekti kaip mišrainę su majonezu, tuomet nereikia dėti salotų lapų ir visus produktus reikia supjaustyti kubeliais.",
  },
  {
    id: 2,
    title: "Tortas su mėlynėm",
    photo:
      "https://www.allrecipes.com/thmb/Ggni4cc5xBNyGbtC9U3laBMv-Qk=/0x512/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/7358-melt-in-your-mouth-blueberry-cake-ddmfs-0595-3x4-hero-9ce903d39b2344409cd68ad8eb81173f.jpg",
    ingredients: {
      "Miltai (g)": 100,
      "Kiaušiniai (vnt.)": 1,
      "Mėlynės (g)": 400,
      "Cukrus (g)": 20,
      "Sviestas (g)": 100,
      "Druskos (ziupsneliai)": 1,
    },
    description:
      "Fantastiškai gaivus ir gardus pyragas. Galima jį kepti ir su kitokiomis uogomis, bet mums su mėlynėmis jis pats pačiausias. Į tešlą dar įdėjome šaukštelį tarkuotos citrinos žievelės, o į įdarą įspaudėme šaukštą citrinos sulčių lengvai rūgštelei. Būtinai būtinai išbandykite!",
  },
  {
    id: 3,
    title: "Makaronai su mėsa",
    photo:
      "https://www.persikas.com/_next/image?url=https%3A%2F%2Fdm2xzko1gj54v.cloudfront.net%2Flanding-blog-post-images%2F18970bb7-be61-4f9c-b7b3-5d09ab6591ee.png&w=640&q=75",
    ingredients: {
      "Makaronai (g)": 120,
      "Malta mėsa (g)": 150,
      "Svogūnas (vnt.)": 0.5,
      "Cesnakas (skilteles)": 2,
      "Pomidorų padažas (g)": 100,
      "Mocarela surio (g)": 50,
    },
    description:
      "Patiekalas, kurį ne tik paruošite labai greitai, bet ir labai skaniai suvalgysite, nes skonis puikus, o sūris suteiks nuostabią kreminę natą. Labai skanus, sotus ir žavus patiekalas, kuriam sunku atsispirti, o jei norite, vietoje mėsos galite įdėti daugiau mėgstamų daržovių!",
  },
  {
    id: 4,
    title: "Lašiša su ryžiais",
    photo:
      "https://www.lamaistas.lt/uploads/modules/recipes/thumb920x573/37213.jpg",
    ingredients: {
      "Lašiša (g)": 180,
      "Ryžiai (g)": 80,
      "Citrina (vnt.)": 0.25,
      "Brokoliai (g)": 100,
    },
    description:
      "Jei dar nespėjote išbandyti garsiosios Emily Mariko lašišos su ryžiais - labai rekomenduojame! Jeigu turite virtų ryžių ir keptos lašišos likučių - paruošite greičiau nei per 10 minučių. Bet patiekalas toks skanus, kad jam tikrai verta ir ryžių išvirti, ir lašišos iškepti!",
  },
  {
    id: 5,
    title: "Blynai",
    photo:
      "https://cdn.pixabay.com/photo/2017/05/07/08/56/pancakes-2291908_1280.jpg",
    ingredients: {
      "Miltai (g)": 100,
      "Pienas (ml)": 200,
      "Kiaušiniai (vnt.)": 2,
      "Cukrus (g)": 15,
      "Druska (g)": 7,
    },
    description:
      " Labai gardūs miltiniai blyneliai. Pagal šį receptą pagaminti jie pavyksta gana ploni, minkštučiai ir tiesiog sutirpsta burnoje. Jeigu mėgstate puresnius, storesnius blynelius, galite vietoje pieno pilti kefyrą, įdėti šiek tiek kepimo miltelių bei daryti truputį tirštesnę tešlą. ",
  },
];

const recipeList = document.getElementById("recipeList");
const portionRange = document.getElementById("portionRange");
const portionValue = document.getElementById("portionValue");
const ingredientList = document.getElementById("ingredientList");

let selectedRecipe = null;

function renderRecipes() {
  recipeList.innerHTML = "";

  recipes.forEach((recipe) => {
    const card = document.createElement("div");
    card.className = "recipeCard";

    card.innerHTML = `
      <img src="${recipe.photo}" alt="${recipe.title}">
      <h3>${recipe.title}</h3>
      <p>${recipe.description}</p>
    `;

    card.addEventListener("click", () => {
      selectedRecipe = recipe;
      highlightSelected(card);
      updateIngredients();
    });

    recipeList.appendChild(card);
  });
}

function updateIngredients() {
  if (!selectedRecipe) {
    ingredientList.innerHTML = "<li>Pasirinkite receptą</li>";
    return;
  }

  const portions = Number(portionRange.value);
  ingredientList.innerHTML = "";

  for (let ingredient in selectedRecipe.ingredients) {
    const baseAmount = selectedRecipe.ingredients[ingredient];
    const totalAmount = baseAmount * portions;

    const li = document.createElement("li");
    li.textContent = `${ingredient}: ${totalAmount}`;
    ingredientList.appendChild(li);
  }
}

function highlightSelected(selectedCard) {
  const cards = document.querySelectorAll(".recipeCard");
  cards.forEach((card) => card.classList.remove("active"));
  selectedCard.classList.add("active");
}

portionRange.addEventListener("input", () => {
  portionValue.textContent = portionRange.value;
  updateIngredients();
});

renderRecipes();
updateIngredients();
