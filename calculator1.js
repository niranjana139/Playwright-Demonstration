import {add} from './addition.js' // Import a named export file 
import { divide } from './division.js';
console.log(add(5, 3)); // Output: 8
console.log(divide(10, 2)); // Output: 5
console.log(divide(10, 0)); // Output: Error: Division by zero is not allowed.


