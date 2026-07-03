const add=require('./addition')
const difference=require('./subtract')
const product=require('./multiply')
const divide=require('./division')

console.log(add(5, 3)); // Output: 8
console.log(difference(5, 3)); // Output: 2
console.log(product(5, 3)); // Output: 15               
console.log(divide(5, 0)); // Output: Error: Division by zero is not allowed.
console.log(divide(5, 2)); // Output: 2.5

