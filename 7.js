function formatPhoneNumber(arr) {
  let area = "", middle = "", last = "";
  for (let i = 0; i < arr.length; i++) {
    if (i < 3) area += arr[i];
    else if (i < 6) middle += arr[i];
    else last += arr[i];
  }
  return `(${area}) ${middle}-${last}`;
}

console.log(formatPhoneNumber([1,2,3,4,5,6,7,8,9,0]));    
