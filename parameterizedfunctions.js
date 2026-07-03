//Create a function , accept names and print Welcome "name"
/*
function functionname(parameters){ -> formal parameters
//statement
}

functionname(parameters) -> actual parameter
*/
/*function greetings(name){
    console.log("Welcome ",name)
}
greetings('Niranjana')
greetings('Ayisha')
greetings('John')

// Write a javascript function that adds 2 numbers. Take the input of numbers as 
// parameter of functions
function add(a,b){
    console.log(a+b)
}
add(4,5)
add(4.5,2.3)
add("Darshita","Raj")
*/
//Write a javascript function that accepts 3 numbers. 
//If the data type of all the 3 values are number, then print the sum
//Hint : typeof
function add(x,y,z){

    if(typeof x=== "number" && typeof y==="number" && typeof z==="number"){
        console.log(x+y+z)
    }
    else{
        console.log("invalid input")
    }
}
add(4,5,6)
add(1,2,"9")