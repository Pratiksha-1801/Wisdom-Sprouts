function countVowels(str) 
{
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) 
    {
    if (vowels.includes(str[i])) 
        {
      count++;
    }
  }
  return `There are ${count} vowels in "${str}".`;
}

console.log(countVowels("Hello, World!"));
