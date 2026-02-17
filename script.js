const API_KEY = "FjmabVmI1ELBLV93gDqgeQnKDXQg3U8MhPYnTHDS";
const container = document.getElementById("current-image-container");
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const historyList = document.getElementById("search-history");

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  getCurrentImageOfTheDay();
  addSearchToHistory();
});

// Get Current Image
async function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];
  fetchImage(currentDate);
}

// Get Image of Selected Date
async function getImageOfTheDay(date) {
  fetchImage(date);
  saveSearch(date);
  addSearchToHistory();
}

// Fetch from API
async function fetchImage(date) {
  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    container.innerHTML = `
      <h2>${data.title}</h2>
      <p>${data.date}</p>
      ${
        data.media_type === "image"
          ? `<img src="${data.url}" alt="${data.title}" />`
          : `<iframe src="${data.url}" frameborder="0"></iframe>`
      }
      <p>${data.explanation}</p>
    `;
  } catch (error) {
    container.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}

// Save Search to Local Storage
function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  if (!searches.includes(date)) {
    searches.push(date);
    localStorage.setItem("searches", JSON.stringify(searches));
  }
}

// Add Search History to UI
function addSearchToHistory() {
  historyList.innerHTML = "";
  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  searches.forEach(date => {
    const li = document.createElement("li");
    li.textContent = date;
    li.addEventListener("click", () => {
      getImageOfTheDay(date);
    });
    historyList.appendChild(li);
  });
}

// Form Submit Event
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const selectedDate = input.value;
  if (selectedDate) {
    getImageOfTheDay(selectedDate);
  }
});
