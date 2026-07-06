// Extract Number From String

// Extrat all number from a string
// Return the numbers as an array

function extract(string) {
  let regex = /[0-9]+/g;

  return string.match(regex);
}

console.log(extract("abc123def456")); // Output = ["123","456"];
console.log(extract("no number here")); // Output = null;
console.log(extract("1a2b3c4d")); // Output = ["1","2","3","4"];

// g is global flag to pass all numbers
