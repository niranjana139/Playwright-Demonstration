/*
for(initialisaion;condition;increment/decrement){
//statements
}
*/
for(let i=1;i<=10;i++){
    console.log(i);
}

//Print even numbers within 1 and 50
for(let i=2;i<=10;i=i+2){
    console.log(i);
}
//for..of loop; Advanced loop
let fruits=['apple','banana','mango','grapes'];
/*for(let j=0;j<fruits.length;j++){
    console.log(fruits[j]);
} 
    //Older approach

for(const f of fruits){
    console.log(f);
}*/

//for ..in loop
/*
for(variable in object){
//statements
}
User to iterate over the properties of an object
*/
let person={
    name:'John',
    age:30,
    city:'New York'
}
for (const key in person){
    console.log(key, person[key])
}