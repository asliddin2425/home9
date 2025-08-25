function numberSplit(num) {
  let left = Math.floor(num / 2);  
  let right = Math.ceil(num / 2);  
  return [left, right];
}
console.log(numberSplit(4));
