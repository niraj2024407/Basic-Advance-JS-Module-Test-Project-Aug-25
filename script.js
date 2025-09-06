const apiKey = "https://api.nasa.gov/planetary/apod?api_key=LCc8yC3V8qH2zpKDNlqx2G9jEKIw2kwPOhuNCX2a&date=2023-03-30"; // Replace with your API key from https://api.nasa.gov
const form = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const imageContainer = document.getElementById("current-image-container");
const searchHistoryList = document.getElementById("search-history");

// Load current image on page load
window.onload = function () {
  getCurrentImageOfTheDay();
  addSearchToHistory();
};

// Fetch current image of the day
async function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];
  await fetchImage(currentDate);
}

// Fetch image of selected date
async function getImageOfTheDay(date) {
  await fetchImage(date);
  saveSearch(date);
  addSearchToHistory();
}

// Fetch and display image
async function fetchImage(date) {
  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?date=${date}&api_key=${apiKey}`
    );
    if (!response.ok) throw new Error("Failed to fetch data from NASA API");
    const data = await response.json();

    imageContainer.innerHTML = `
      <h2>${data.title} (${date})</h2>
      ${data.media_type === "image" 
        ? `<img src="${data.url}" alt="${data.title}">`
        : `<iframe width="560" height="315" src="${data.url}" frameborder="0" allowfullscreen></iframe>`
      }
      <p>${data.explanation}</p>
    `;
  } catch (error) {
    imageContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
  }
}

// Save search to localStorage
function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  if (!searches.includes(date)) {
    searches.push(date);
    localStorage.setItem("searches", JSON.stringify(searches));
  }
}

// Display search history
function addSearchToHistory() {
  searchHistoryList.innerHTML = "";
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  searches.forEach((date) => {
    const li = document.createElement("li");
    li.textContent = date;
    li.addEventListener("click", () => {
      getImageOfTheDay(date);
    });
    searchHistoryList.appendChild(li);
  });
}

// Handle form submit
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const date = searchInput.value;
  if (date) {
    getImageOfTheDay(date);
  }
});
