
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const clearFilters = document.getElementById("clearFilters");
const emptyClearFilters = document.getElementById("emptyClearFilters");
const serviceList = document.getElementById("serviceList");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const loadError = document.getElementById("loadError");

let services = [];

async function loadServices() {
  try {
    const response = await fetch("data/services.json");

    if (!response.ok) {
      throw new Error("Could not load services");
    }

    services = await response.json();

    loadCategories();
    displayServices();
  } catch (error) {
    console.error(error);
    loadError.hidden = false;
  }
}

function loadCategories() {
  const categories = [...new Set(services.map(service => service.category))];

  categories.sort().forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function displayServices() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const sortValue = sortSelect.value;

  let filteredServices = services.filter(service => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchText) ||
      service.description.toLowerCase().includes(searchText) ||
      service.category.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      service.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortValue === "name-asc") {
    filteredServices.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortValue === "name-desc") {
    filteredServices.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortValue === "price-asc") {
    filteredServices.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-desc") {
    filteredServices.sort((a, b) => b.price - a.price);
  } else if (sortValue === "rating-desc") {
    filteredServices.sort((a, b) => b.rating - a.rating);
  }

  serviceList.replaceChildren();

  resultCount.textContent =
    `Showing ${filteredServices.length} of ${services.length} services`;

  emptyState.hidden = filteredServices.length !== 0;

  filteredServices.forEach(service => {
    const card = document.createElement("article");
    card.className = "service-card";

    const name = document.createElement("h3");
    name.textContent = service.name;

    const category = document.createElement("p");
    category.textContent = `Category: ${service.category}`;

    const description = document.createElement("p");
    description.textContent = service.description;

    const price = document.createElement("p");
    price.textContent = `Price: ₹${service.price}`;

    const rating = document.createElement("p");
    rating.textContent = `Rating: ⭐ ${service.rating}`;

    card.append(name, category, description, price, rating);
    serviceList.appendChild(card);
  });
}

function resetFilters() {
  searchInput.value = "";
  categoryFilter.value = "all";
  sortSelect.value = "name-asc";
  displayServices();
}

searchInput.addEventListener("input", displayServices);
categoryFilter.addEventListener("change", displayServices);
sortSelect.addEventListener("change", displayServices);
clearFilters.addEventListener("click", resetFilters);
emptyClearFilters.addEventListener("click", resetFilters);

loadServices();
