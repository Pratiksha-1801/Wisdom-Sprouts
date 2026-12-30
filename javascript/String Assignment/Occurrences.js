function countCharacter(str, char) 
{
  let count = 0;
  for (let i = 0; i < str.length; i++) 
  {
    if (str[i] === char) 
    {
      count++;
    }
  }
  console.log(str);
  return `Occurrences of '${char}' in given string: ${count}`;
}
console.log(countCharacter("hello world", "o"));
