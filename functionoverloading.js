function add(a, b) {
    return a + b;
}
function add(a, b, c=0) {// Function overloading is not natively supported in JavaScript, 
// but we can achieve similar behavior using default parameters or by checking 
// the number of arguments passed to the function.
    return a + b + c;
}

console.log(add(1, 2)); // Output: 3
console.log(add(1, 2, 3)); // Output: 6

/*
If the value input is 1 parameter, find radius of circle
if the value input is 2 parameters, find area of rectangle
if the value input is 3 parameters, find areas of triangle
*/

function calculateArea(a,b,c){
    if(arguments.length===1){
        // Area of Circle
        return 3.14 * a * a;
    }
    else if(arguments.length===2){
        // Area of Rectangle
        return a * b;
    }
    else if(arguments.length===3){
        // Area of Triangle
        return 0.5 * a * b;
    }
}

function add(x,y){
return x+y;

}
console.log(add(2,3));
console.log(add("Hllo   "," World"));
