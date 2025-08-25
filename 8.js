function spelling(word) {
  let result = [];
  let temp = "";
  for (let i = 0; i < word.length; i++) {
    temp += word[i];
    result.push(temp);
  }
  return result;
}

console.log(spelling("bee"));     
