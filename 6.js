function returnVowel(arr) {
  let vowels = "aeiou";
  let result = [];

  for (let str of arr) {
    let collected = "";
    for (let ch of str) {
      if (vowels.includes(ch)) {
        collected += ch;
      }
    }
    result.push(collected);
  }

  return result;
}

console.log(returnVowel(["Assalomu alaykum", "salom", "Najot ta'lim"]));
