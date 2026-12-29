let numbers = [];
let evenNumbers = [];
let oddNumbers = [];

const numberInput = document.getElementById("numberInput");
const errorMsg = document.getElementById("errorMsg");

const addBtn = document.getElementById("addBtn");
const showEvenBtn = document.getElementById("showEvenBtn");
const showOddBtn = document.getElementById("showOddBtn");
const clearBtn = document.getElementById("clearBtn");

const originalDisplay = document.getElementById("originalDisplay");
const evenDisplay = document.getElementById("evenDisplay");
const oddDisplay = document.getElementById("oddDisplay");

function renderList(container, arr) {
  container.innerHTML = "";
  arr.forEach((num) => {
    const span = document.createElement("span");
    span.textContent = num;
    container.appendChild(span);
  });
}

function addNumber() {
  const rawValue = numberInput.value.trim();
  const num = Number(rawValue);

  if (rawValue === "" || isNaN(num) || !Number.isInteger(num)) {
    errorMsg.textContent = "Please enter a valid whole number";
    return;
  }

  errorMsg.textContent = "";
  numbers.push(num);
  numberInput.value = "";
  numberInput.focus();

  renderList(originalDisplay, numbers);
}

function showEven() {
  evenNumbers = numbers.filter((num) => num % 2 === 0);
  renderList(evenDisplay, evenNumbers);
}

function showOdd() {
  oddNumbers = numbers.filter((num) => num % 2 !== 0);
  renderList(oddDisplay, oddNumbers);
}

function clearAll() {
  numbers = [];
  evenNumbers = [];
  oddNumbers = [];
  numberInput.value = "";
  errorMsg.textContent = "";

  originalDisplay.innerHTML = "";
  evenDisplay.innerHTML = "";
  oddDisplay.innerHTML = "";
}

addBtn.addEventListener("click", addNumber);
showEvenBtn.addEventListener("click", showEven);
showOddBtn.addEventListener("click", showOdd);
clearBtn.addEventListener("click", clearAll);

numberInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addNumber();
  }
});
