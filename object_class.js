//Write a class to represent cars with attributes "mileage","color","brand"
/*
class classname{
//constructors
//attributes
//functions
}
*/

class Car{
    constructor(mileage,color,brand){
        this.mileage=mileage;
        this.color=color;
        this.brand=brand;
    }
    displayCarDetails(){
        console.log("Car Details : ")
        console.log("Mileage : ",this.mileage)
        console.log("Color : ",this.color)
        console.log("Brand : ",this.brand)
    }
}
let car1=new Car(20,"Red","Toyota")
car1.displayCarDetails()
let car2=new Car(25,"Blue","Honda")
car2.displayCarDetails()

//create a class Student with attributes studentid, name, course.
//  Write a function to display the details
class Student{
    constructor(studentid,name,course){
        this.studentid=studentid;
        this.name=name;
        this.course=course;
    }
    displayStudentDetails(){
        console.log("Student Details : ")
        console.log("Student ID : ",this.studentid) 
        console.log("Name : ",this.name)
        console.log("Course : ",this.course)
    }
}
const student1=new Student(101,"Niranjana","BCA")
student1.displayStudentDetails()
const student2=new Student(102,"Rahul","MCA")
student2.displayStudentDetails()