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
      //  super.makeSound();
        console.log("Bark");
    }
}

const dog1=new Dog("Buddy","Golden Retriever");
dog1.makeSound();
    

