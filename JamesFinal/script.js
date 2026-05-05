const breeds = [
  {
    name: "Merino",
    micron: 18.5,
    uses: "next-to-skin",
    fleeceWeightKg: 4.5,
    eweWeightKg: 55,
    notes: "Famous ultra-fine wool for base layers and luxury knitwear."
  },
  {
    name: "Rambouillet",
    micron: 21.0,
    uses: "next-to-skin",
    fleeceWeightKg: 5.2,
    eweWeightKg: 70,
    notes: "Fine wool with strong staple length, good all-purpose fine fiber."
  },
  {
    name: "Corriedale",
    micron: 27.0,
    uses: "handspinning",
    fleeceWeightKg: 5.5,
    eweWeightKg: 75,
    notes: "Popular for handspinners due to balanced softness and durability."
  },
  {
    name: "Romney",
    micron: 33.0,
    uses: "outerwear",
    fleeceWeightKg: 4.8,
    eweWeightKg: 80,
    notes: "Strong longwool used for outerwear, weaving yarn, and blankets."
  },
  {
    name: "Lincoln",
    micron: 38.0,
    uses: "outerwear",
    fleeceWeightKg: 7.0,
    eweWeightKg: 100,
    notes: "Heavy lustrous fleece ideal for rugs, texture, and durable fabrics."
  },
  {
    name: "Shetland",
    micron: 24.0,
    uses: "handspinning",
    fleeceWeightKg: 2.0,
    eweWeightKg: 40,
    notes: "Fine to medium wool with many natural colors and heritage appeal."
  }
];

const breedGrid = document.getElementById("breed-grid");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search");
const useFilter = document.getElementById("use-filter");
const themeToggle = document.getElementById("theme-toggle");
const showFinestButton = document.getElementById("show-finest");
const tipText = document.getElementById("tip-text");

let highlightedBreedName = "";

function renderBreeds(list) {
  breedGrid.innerHTML = list
    .map((breed, index) => {
      const isFinest = breed.name === highlightedBreedName;
      return `
        <article class="card ${isFinest ? "finest" : ""}" style="--delay:${index * 60}ms">
          <h3>${breed.name}</h3>
          <p><strong>Micron:</strong> ${breed.micron} µm</p>
          <p><strong>Primary use:</strong> ${breed.uses.replace("-", " ")}</p>
          <p><strong>Fleece weight:</strong> ${breed.fleeceWeightKg} kg</p>
          <p><strong>Ewe weight:</strong> ${breed.eweWeightKg} kg</p>
          <p>${breed.notes}</p>
        </article>
      `;
    })
    .join("");

  resultCount.textContent = `Showing ${list.length} breed${list.length === 1 ? "" : "s"}`;
}

function getFilteredBreeds() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const useValue = useFilter.value;

  return breeds.filter((breed) => {
    const nameMatches = breed.name.toLowerCase().includes(searchValue);
    const useMatches = useValue === "all" || breed.uses === useValue;
    return nameMatches && useMatches;
  });
}

function applyFilters() {
  const filtered = getFilteredBreeds();
  renderBreeds(filtered);
}

function toggleTheme() {
  const body = document.body;
  const currentTheme = body.getAttribute("data-theme");
  const nextTheme = currentTheme === "light" ? "dark" : "light";

  body.setAttribute("data-theme", nextTheme);
  themeToggle.textContent = nextTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  themeToggle.setAttribute("aria-label", themeToggle.textContent);
  localStorage.setItem("theme", nextTheme);
}

function highlightFinestBreed() {
  const finest = breeds.reduce((best, current) => (current.micron < best.micron ? current : best), breeds[0]);
  highlightedBreedName = finest.name;
  tipText.textContent = `${finest.name} is currently the finest wool in this list at ${finest.micron} microns.`;
  applyFilters();
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (!savedTheme) {
    return;
  }

  document.body.setAttribute("data-theme", savedTheme);
  themeToggle.textContent = savedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  themeToggle.setAttribute("aria-label", themeToggle.textContent);
}

searchInput.addEventListener("input", applyFilters);
useFilter.addEventListener("change", applyFilters);
themeToggle.addEventListener("click", toggleTheme);
showFinestButton.addEventListener("click", highlightFinestBreed);

initializeTheme();
applyFilters();
