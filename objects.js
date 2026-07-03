let student ={
    name:"Niranjana",
    age:25,
    city:"Calicut"
}
console.log(student)
console.log(typeof student)
console.log(student.name)
console.log(student.place)//Returns undefined as place is not a property of student object
student.course="BCA" //Adding a new property to the object
console.log(student)
delete student.age//Deleting a property from the object
console.log(student)