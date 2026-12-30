function getInput() {
  return document.getElementById("inputpara").value;
}

function showResult(output) {
  document.getElementById("result").innerText = output;
}

function clearAll() {
  const inputBox = document.getElementById("inputpara");
  inputBox.value = "";
  document.getElementById("result").innerText = "Result";
  inputBox.focus();
}

function toCapitalize() {
  const str = getInput();
  if (!str) return showResult("Please enter some text first.");
  showResult(str.toUpperCase());
}

function convertToSmallCase() {
  const str = getInput();
  if (!str) return showResult("Please enter some text first.");
  showResult(str.toLowerCase());
}

function toTitleCase() {
  const str = getInput();
  if (!str) return showResult("Please enter some text first.");
  const titleCased = str
    .toLowerCase()
    .split(" ")
    .map(word => (word ? word[0].toUpperCase() + word.slice(1) : ""))
    .join(" ");
  showResult(titleCased);
}

function countSpaces() {
  const str = getInput();
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") count++;
  }
  showResult(`Total Spaces: ${count}`);
}

function replaceSpacesWithHyphen() {
  const str = getInput();
  if (!str) return showResult("Please enter some text first.");
  showResult(str.replaceAll(" ", "-"));
}

function countLines() {
  const str = getInput();
  if (!str) return showResult("Total Lines: 0");
  const lines = str.split("\n").length;
  showResult(`Total New Lines: ${lines}`);
}

function countVowels() {
  const str = getInput();
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) count++;
  }
  showResult(`Vowels Count: ${count}`);
}

function countConsonants() {
  const str = getInput().toLowerCase();
  const vowels = "aeiou";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "a" && str[i] <= "z" && !vowels.includes(str[i])) {
      count++;
    }
  }
  showResult(`Consonants Count: ${count}`);
}

function reverseString() {
  const str = getInput();
  if (!str) return showResult("Please enter some text first.");
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  showResult(reversed);
}

function checkPalindrome() {
  const str = getInput().trim();
  if (!str) return showResult("Please enter some text first.");
  const cleanStr = str.toLowerCase();
  const reversed = cleanStr.split("").reverse().join("");
  if (cleanStr === reversed) {
    showResult(`"${str}" is a Palindrome.`);
  } else {
    showResult(`"${str}" is NOT a Palindrome.`);
  }
}

function sortString() {
  const str = getInput();
  if (!str) return showResult("Please enter some text first.");
  const sorted = str.split("").sort().join("");
  showResult(sorted);
}

function extractFirstWord() {
  const str = getInput().trim();
  if (!str) return showResult("Please enter some text first.");
  const firstWord = str.split(" ")[0];
  showResult(`First Word: ${firstWord}`);
}

function sortWords() {
  const str = getInput().trim();
  if (!str) return showResult("Please enter some text first.");
  const sortedWords = str.split(/\s+/).sort().join(" ");
  showResult(sortedWords);
}

function reverseSentenceWords() {
  const str = getInput().trim();
  if (!str) return showResult("Please enter some text first.");
  const reversedSentence = str.split(/\s+/).reverse().join(" ");
  showResult(reversedSentence);
}
