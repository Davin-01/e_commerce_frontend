const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productCards = document.querySelectorAll(".product-card");

const sortProductsSelect = document.getElementById("sortProducts");
const productsGrid = document.querySelector(".products-grid");

function filterProducts() {
  const searchText = searchInput.value.toLowerCase().trim();

  const selectedCategory = categoryFilter.value;

  productCards.forEach(function (card) {
    const productName = card.querySelector("h3").textContent.toLowerCase();

    const productCategory = card.dataset.category;

    const matchesSearch = productName.includes(searchText);

    const matchesCategory =
      selectedCategory === "all" || productCategory === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase().trim();

  productCards.forEach(function (card) {
    const productText = card.textContent.toLowerCase();

    if (productText.includes(searchValue)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
});

categoryFilter.addEventListener("change", function () {
  const selectedCategory = categoryFilter.value;

  productCards.forEach(function (card) {
    const productCategory = card.dataset.category;

    if (selectedCategory === "all") {
      card.style.display = "";
    } else if (productCategory === selectedCategory) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
});

function sortProducts() {
  const sortValue = sortProductsSelect.value;

  const productsArray = Array.from(productsGrid.children);

  if (sortValue === "low") {
    productsArray.sort(
      (a, b) => Number(a.dataset.price) - Number(b.dataset.price),
    );
  } else if (sortValue === "high") {
    productsArray.sort(
      (a, b) => Number(b.dataset.price) - Number(a.dataset.price),
    );
  } else if (sortValue === "rating") {
    productsArray.sort(
      (a, b) => Number(b.dataset.rating) - Number(a.dataset.rating),
    );
  } else if (sortValue === "latest") {
    productsArray.sort(
      (a, b) => new Date(b.dataset.date) - new Date(a.dataset.date),
    );
  }

  productsArray.forEach((product) => {
    productsGrid.appendChild(product);
  });
}
