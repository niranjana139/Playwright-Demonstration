class Vehicle{
    constructor(brand, model){
        this.brand = brand;
        this.model = model;
    }
    displayInfo(){
        console.log("Vehicle Brand: " + this.brand + ", Model: " + this.model);
    }   
}
class Motorcycle extends Vehicle{
    constructor(brand, model, type){
        super(brand, model);
        this.type = type;
    }
    displayInfo(){
        super.displayInfo();
        console.log("Motorcycle Type: " + this.type);
    }
}
class Car extends Vehicle{
    constructor(brand, model, doors){
        super(brand, model);
        this.doors = doors;
    }
    displayInfo(){
        super.displayInfo();
        console.log("Car Doors: " + this.doors);
    }
}
let car1 = new Car("Toyota", "Camry", 4);
car1.displayInfo();
let motorcycle1 = new Motorcycle("Harley-Davidson", "Street 750", "Cruiser");
motorcycle1.displayInfo();