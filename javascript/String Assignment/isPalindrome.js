function isPalindrome(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  if (str === reversed) {
    return `"${str}" is a Palindrome.`;
  } else {
    return `"${str}" is not a Palindrome.`;
  }
}

console.log(isPalindrome("madam")); 
console.log(isPalindrome("hello")); 
