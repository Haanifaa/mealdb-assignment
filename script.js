let allMealsData = [];
let currentSearchLimit = 0;

function searchMeals() {
    const searchTerm = document.getElementById("searchInput").value.trim();
    const limit = parseInt(document.getElementById("limitInput").value);
    const container = document.getElementById("resultsContainer");
    const showAllBtn = document.getElementById("showAllBtn");

    if (!searchTerm) {
        alert("Please enter a meal name to search!");
        return;
    }

    container.innerHTML = "";
    showAllBtn.classList.add("d-none"); 
    
    // Show loading spinner
    container.innerHTML = `
        <div class="text-center w-100 mt-5">
            <div class="spinner-border text-danger" role="status" style="width: 3rem; height: 3rem;"></div>
            <p class="mt-3 text-dark fw-bold">Searching for ${searchTerm}...</p>
        </div>`;

    // Scroll down to the results section smoothly
    document.getElementById("resultsSection").scrollIntoView({ behavior: 'smooth' });

    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            container.innerHTML = "";

            if (data.meals === null) {
                container.innerHTML = `<div class="alert alert-warning text-center w-100 mx-auto" style="max-width: 600px;">No meals found for "${searchTerm}". Try another search!</div>`;
                return;
            }

            allMealsData = data.meals;
            currentSearchLimit = limit > allMealsData.length ? allMealsData.length : limit;

            displayMeals(currentSearchLimit);

            if (allMealsData.length > currentSearchLimit) {
                showAllBtn.classList.remove("d-none");
            }
        })
        .catch(error => {
            console.error("Error fetching data:", error);
            container.innerHTML = `<div class="alert alert-danger w-100">Failed to connect to the API.</div>`;
        });
}

function displayMeals(limit) {
    const container = document.getElementById("resultsContainer");
    container.innerHTML = "";

    for (let i = 0; i < limit; i++) {
        const meal = allMealsData[i];
        const colDiv = document.createElement("div");
        colDiv.className = "col-md-6 col-lg-4";

        colDiv.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                <div class="card-body">
                    <h5 class="card-title mb-1">${meal.strMeal}</h5>
                    <h6 class="card-subtitle mb-3 text-uppercase">Meal ID: ${meal.idMeal}</h6>
                    <p class="card-text instructions">${meal.strInstructions}</p>
                </div>
                <div class="card-footer bg-white border-0 pb-3">
                    <a href="${meal.strYoutube ? meal.strYoutube : '#'}" target="_blank" class="btn btn-outline-danger w-100">Watch Video</a>
                </div>
            </div>
        `;
        container.appendChild(colDiv);
    }
}

function showAllMeals() {
    displayMeals(allMealsData.length);
    document.getElementById("showAllBtn").classList.add("d-none");
}

// Allow pressing "Enter" to search
document.getElementById("searchInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchMeals();
    }
});
