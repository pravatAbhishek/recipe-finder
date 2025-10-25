async function getFood(query) {
    const cardContainer = document.getElementById("card-container")
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    const response = await fetch(url)
    const data = await response.json()
    const meals_array = data.meals
    console.log(meals_array);

    if(meals_array){
        let html = ""
        meals_array.forEach(meal => {
            html += `<div class="card" data-id="${meal['idMeal']}">
                <img src="${meal['strMealThumb']}" alt="${meal['strMeal']}" class="card-img">
                <h3 class="card-title">${meal['strMeal']}</h3>
                <p class="typeofood">${meal['strArea']}</p>
                <p class="timep">${meal['strCategory']}</p>
            </div>`
        });

        cardContainer.innerHTML = html
        addCardClickListeners()
    }
    else{
        cardContainer.innerHTML = "<p>No recipes found</p>"
    }
}

function getValue(){
    const input = document.getElementById("search-input");
    const query = input.value;
    if(query.trim() !== "") {
        getFood(query)
    }
}

function addCardClickListeners() {
    const cards = document.querySelectorAll(".card")
    cards.forEach(card => {
        card.addEventListener("click", function() {
            const mealId = this.getAttribute("data-id")
            showMealDetails(mealId)
        })
    })
}

async function showMealDetails(mealId) {
    const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
    const response = await fetch(url)
    const data = await response.json()
    const meal = data.meals[0]
    
    document.getElementById("modal-img").src = meal.strMealThumb
    document.getElementById("modal-img").alt = meal.strMeal
    document.getElementById("modal-title").textContent = meal.strMeal
    document.getElementById("modal-category").textContent = meal.strCategory
    document.getElementById("modal-area").textContent = meal.strArea
    document.getElementById("modal-instructions").textContent = meal.strInstructions
    
    const ingredientsList = document.getElementById("ingredients-list")
    ingredientsList.innerHTML = ""
    
    for(let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]
        const measure = meal[`strMeasure${i}`]
        
        if(ingredient && ingredient.trim() !== "") {
            const li = document.createElement("li")
            li.textContent = `${measure} ${ingredient}`
            ingredientsList.appendChild(li)
        }
    }
    

    const videoLink = document.getElementById("modal-video")
    if(meal.strYoutube) {
        videoLink.href = meal.strYoutube
        videoLink.style.display = "inline-block"
    } else {
        videoLink.style.display = "none"
    }
    

    document.getElementById("modal-overlay").classList.add("active")
}

function closeModal() {
    document.getElementById("modal-overlay").classList.remove("active")
}

document.addEventListener("click", function(e) {
    const modalOverlay = document.getElementById("modal-overlay")
    if(e.target === modalOverlay) {
        closeModal()
    }
})


document.addEventListener("keydown", function(e) {
    if(e.key === "Escape") {
        closeModal()
    }
})