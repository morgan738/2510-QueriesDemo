/* const recipes = [
  { name: "kevin's famous chili" },
  { name: "grandma's homebaked cookies" },
  { name: "my instant noodles" },
];

const recipeList = document.querySelector("#recipeList");

const render = () => {
  const html = recipes.map((recipe) => {
    return `
            <div>
                <h2>${recipe.name}</h2>
            </div>
        `;
  });

  recipeList.innerHTML = html.join("");
};
render();
 */
//////////////////////////////////////////////////////////////
const recipeList = document.querySelector("#recipeList");
const singleRecipe = document.querySelector("#singleRecipe");

//this is state
let recipes = [];
let singleRecipeObj;

const render = () => {
  const html = recipes.map((recipe) => {
    return `
            <div>
                <h2 class="rName" data-id=${recipe.id}>${recipe.name}</h2>
            </div>
        `;
  });
  //console.log(html);
  recipeList.innerHTML = html.join("");
  if (!singleRecipeObj) {
    singleRecipe.innerHTML = `<div><h3>Please select a recipe to see details!</h3></div>`;
  } else {
    singleRecipe.innerHTML = `
        <div>
            <h2>${singleRecipeObj.name}</h2>
            <p>
                ${singleRecipeObj.description}
            </p>
            <img src=${singleRecipeObj.imageUrl}/>
        </div>
    `;
  }
};

const fetchRecipes = async () => {
  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-ftb-et-web-ft/recipes"
    );
    //throw new Error("oops, database is down");
    const obj = await response.json();
    console.log(obj.data);
    recipes = obj.data;
    render();
  } catch (error) {
    console.error(error);
  }
};

const fetchSingleRecipes = async (id) => {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-ftb-et-web-ft/recipes/${id}`
    );
    const obj = await response.json();
    console.log(obj.data);
    singleRecipeObj = obj.data;
    render();
  } catch (error) {
    console.error(error);
  }
};

fetchRecipes();

recipeList.addEventListener("click", (event) => {
  //console.log(event.target);
  if (event.target.classList.contains("rName")) {
    const id = event.target.getAttribute("data-id") * 1;
    fetchSingleRecipes(id);
    /**
     * const foundRecipe = recipes.find((recipe) => {
     *  return recipe.id === id
     * })
     * foundRecipe = singleRecipeObj
     * render()
     */
  }
});
