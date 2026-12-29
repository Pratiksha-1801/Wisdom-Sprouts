const items = ["Audi", "BMW", "Mercedes", "Toyota", "Honda", "Ford"];

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const arrayContainer = document.getElementById("arrayContainer");
const resultMessage = document.getElementById("resultMessage");

function renderArray(searchQuery = "") {
  arrayContainer.innerHTML = "";
  let foundItem = null;

  items.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = item;
    span.className = "array-item";

    if (searchQuery !== "" && item.toLowerCase() === searchQuery.toLowerCase()) {
      span.classList.add("highlight");
      foundItem = item;
    }

    arrayContainer.appendChild(span);
  });

  if (searchQuery === "") {
    resultMessage.textContent = "";
  } else if (foundItem) {
    resultMessage.textContent = foundItem;
  } else {
    resultMessage.textContent = "No matches found";
  }
}

function handleSearch() {
  const query = searchInput.value.trim();
  renderArray(query);
}

searchBtn.addEventListener("click", handleSearch);

searchInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    handleSearch();
  }
});

renderArray();
