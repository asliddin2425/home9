function func([a, b]) {
  if (b === 0) return 0;
  if (b > 0) return a + func([a, b - 1]);
  return -func([a, -b]);
}

console.log(func([3, 4]));   
