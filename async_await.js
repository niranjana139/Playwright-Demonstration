//Write an synchronous function that finds the square of a number and returns the result. 
async function square(num){
   let res=await num*num
   return res;
}
console.log(await square(5)); // Output: 25

// Return a string with message "Hello World" using async/await function.
async function greet(){
   let msg="Hello World"
   return msg;
}
console.log(await greet()); // Output: Hello World