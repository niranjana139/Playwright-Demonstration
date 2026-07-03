//a function named greet. print hello, good morning in console
//function definition
function greet(){
    console.log("hello, good morning")
}
/*greet() //function call
greet()
greet()
for(let i=0;i<50;i++){
    greet()
}*/
let flag=true
for(let j=1;j<=5;j++){
    if(flag==true){
        greet()
    }
    if(j==2){
        flag=false
    }
}

//Write a javascript function to print Welcome and invoke it accordingly
function get_message(){
    console.log("Welcome")
}
get_message()

