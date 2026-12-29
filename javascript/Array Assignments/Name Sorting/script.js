let names = [];

const nameInput = document.getElementById("nameInput");
const addNameBtn = document.getElementById("addNameBtn");
const sortBtn = document.getElementById("sortBtn");
const resetBtn = document.getElementById("resetBtn");
const nameDisplay = document.getElementById("nameDisplay");

function renderNames() {
  nameDisplay.textContent = names.join(", ");
}

function addName() {
  const nameValue = nameInput.value.trim();

  if (nameValue !== "") {
    names.push(nameValue);
    nameInput.value = "";
    nameInput.focus();
    renderNames();
  }
}

function sortNames() {
  names.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  renderNames();
}

function resetNames() {
  names = [];
  nameInput.value = "";
  renderNames();
}

addNameBtn.addEventListener("click", addName);
sortBtn.addEventListener("click", sortNames);
resetBtn.addEventListener("click", resetNames);

nameInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addName();
  }
});
