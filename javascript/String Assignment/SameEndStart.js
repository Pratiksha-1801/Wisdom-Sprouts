function startsAndEndsSame(str) {
  if (str.length === 0) {
    return "String is empty.";
  }

  if (str[0] === str[str.length - 1]) {
    return `"${str}" starts and ends with the same character ('${str[0]}').`;
  } else {
    return `"${str}" does not start and end with the same character.`;
  }
}

console.log(startsAndEndsSame("radar")); 
console.log(startsAndEndsSame("hello")); 