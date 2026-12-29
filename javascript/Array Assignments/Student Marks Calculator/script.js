let marks = [];

const markInput = document.getElementById("markInput");
const addMarkBtn = document.getElementById("addMarkBtn");
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const totalMarksEl = document.getElementById("totalMarks");
const avgMarksEl = document.getElementById("avgMarks");
const highestMarkEl = document.getElementById("highestMark");
const lowestMarkEl = document.getElementById("lowestMark");

function addMark() {
  const value = parseFloat(markInput.value);

  if (!isNaN(value) && value >= 0) {
    marks.push(value);
    markInput.value = "";
    markInput.focus();
  } else {
    alert("Please enter a valid mark.");
  }
}

function calculateResults() {
  if (marks.length === 0) {
    alert("Please add at least one mark first.");
    return;
  }

  let total = 0;
  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
  }

  const average = total / marks.length;
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);

  totalMarksEl.textContent = total;
  avgMarksEl.textContent = average.toFixed(2);
  highestMarkEl.textContent = highest;
  lowestMarkEl.textContent = lowest;
}

function resetAll() {
  marks = [];
  markInput.value = "";
  totalMarksEl.textContent = "0";
  avgMarksEl.textContent = "0.00";
  highestMarkEl.textContent = "0";
  lowestMarkEl.textContent = "0";
}

addMarkBtn.addEventListener("click", addMark);
calculateBtn.addEventListener("click", calculateResults);
resetBtn.addEventListener("click", resetAll);

markInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addMark();
  }
});
