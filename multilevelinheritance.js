class Animal{
    constructor(name){
        this.name=name;
    }
    makeSound(){
        console.log("Animal makes sound");
    }
}

class Dog extends Animal{
    constructor(name,breed){
        super(name);
        this.breed=breed;
    }
    makeSound(){
        super.makeSound();
        console.log("Bark");
    }
}
class Puppy extends Dog{
    constructor(name,breed,age){
        super(name,breed);
        this.age=age;
    }
    makeSound(){
        super.makeSound();
        console.log("Puppy barks");
    }
}
const puppy1=new Puppy("Max","Labrador",6);
puppy1.makeSound();