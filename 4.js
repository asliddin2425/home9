function findOddNumber(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {   
      return arr[i];          
    }
  }
  return null;
}
console.log(findOddNumber([4, 12, 42, 9, 12, 3]));  
