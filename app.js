
const menuToggle = document.querySelector("#menu-toggle");
const menuIconOpen = document.querySelector("#menu-icon-open");
const menuIconClose = document.querySelector("#menu-icon-close");
const mobileMenu = document.querySelector("#mobile-menu");

const recipeInput = document.querySelector("#recipeInput");
const searchBtn = document.querySelector("#searchBtn");
const status = document.querySelector("#status")
const favoritesContainer = document.querySelector("#favoritesContainer");
const recipesContainer = document.querySelector("#recipesContainer");
const recipeContent = document.querySelector("recipeContent");
const instruction = document.querySelector("#instruction");





if(menuToggle && menuIconOpen && menuIconClose && mobileMenu){
    menuToggle.addEventListener('click', () =>{
        mobileMenu.classList.toggle('hidden');
        menuIconOpen.classList.toggle('hidden')
        menuIconClose.classList.toggle('hidden')
    })
}

//Variable Declaration
let recipes = [] ;
let timeOut;
let currentPage = 1;

// Get recipe from LocalStorage
const favorites = [];
const savedRecipes = localStorage.getItem('favorites');
if(savedRecipes){
    favorites = JSON.parse(savedRecipes);
}

// Request To Api
async function getRecipes(name) {
    status.textContent = "Loading...";
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(name)}`;
    try{
        
        const req = await fetch(url);
        let response = await req.json();

        status.textContent = "";

        recipes = response.meals;
        renderRecipes(response.meals)

        return response;
    }catch(error){
        recipesContainer.innerHTML = `<p>Error: Can't get recipe.${error}</p>`;
        status.textContent = "";
        console.error(error);

    }
}

// Recipes Instruction
async function recipeInstr(id) {
    
}


// Render Recipes
function renderRecipes(recipesInfo){
    recipesContainer.innerHTML = "";

    recipesInfo.forEach(recipeInfo =>{
        const recipeImg =
          recipeInfo.strMealThumb === "N/A"
            ? "https://placehold.co/300x250?text=No+Image"
            : recipeInfo.strMealThumb;

            const divHtml = document.createElement("div");
            divHtml.classList.add(
              "bg-[#E8E1D4]", "rounded-xl", "shadow-md", "p-4", "cursor-pointer", "hover:shadow-xl", "overflow-hidden", "hover:-translate-y-1.5", "transition", "duration-300", "flex", "flex-col", "h-full",
            );

            const imgClick = document.createElement("div");
            //imgClick.addEventListener('click', listener)
            const recipeImgTag = document.createElement("img");
            recipeImgTag.setAttribute("src", recipeImg);
            recipeImgTag.setAttribute("alt", recipeInfo.strMeal);
            recipeImgTag.classList.add("w-full", "h-40", "object-cover", "rounded-xl", "mb-4");
            const recipeTitle = document.createElement('h3');
            recipeTitle.classList.add("text-lg", "font-bold", "mb-2")
            recipeTitle.textContent = recipeInfo.strMeal;
            const category = document.createElement('p');
            const identifier = document.createElement('p');
            identifier.setAttribute("id", "IdMeal");
            identifier.classList.add("hidden");
            identifier.textContent = recipeInfo.idMeal;
            category.textContent = recipeInfo.strCategory;

            const btnContainer = document.createElement('div');
            btnContainer.classList.add('flex', "gap-2", "mt-2")
            const btn1 = document.createElement('button');
            const btn2 = document.createElement('button');
            btn1.classList.add(
              "bg-[#F3E4C9]",
              "rounded-full",
              "item-center",
              "px-4",
              "py-2",
              "hover:border-[#FFF]",
              "hover:bg-[#6B5429]",
              "transition",
            );
            btn2.classList.add(
              "bg-[#CEBB97]",
              "rounded-full",
              "item-center",
              "px-4",
              "py-2",
              "hover:border-amber-700", "hover:bg-white", "transition"
            );
            btn1.textContent = `Add to Favorite`
            btn2.textContent = `Instruction`

            recipesContainer.appendChild(divHtml)
            divHtml.appendChild(imgClick)
            imgClick.appendChild(recipeImgTag)
            imgClick.appendChild(recipeTitle)
            imgClick.appendChild(identifier)
            imgClick.appendChild(category)
            divHtml.appendChild(btnContainer)
            btnContainer.appendChild(btn1)
            btnContainer.appendChild(btn2)

    })
}



// function renderFavorites(recipe){
    
// }

searchBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    const recipe = recipeInput.value.trim();
    getRecipes(recipe);
})

recipeInput.addEventListener('input', ()=>{
    clearTimeout(timeOut);
    timeOut = setTimeout(() =>{
        const recipe = recipeInput.value.trim();
        if(recipe !== "") {getRecipes(recipe)}
    }, 500)
})

recipeInput.addEventListener('keydown', (e)=>{
    if(e === 'Enter'){
        e.preventDefault();
        const recipe = recipeInput.value.trim();
        getRecipes(recipe)
    }
})

