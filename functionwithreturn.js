

//Write a javascript function that returns the result of it. Perform multiplication and find the product
/*function product(a,b){
    return a*b
}
console.log(product(4,2))
let res=product(5,3)
console.log(res)

//Write a js function that performs basic arithmetic operations and return its values
function calculator(p,q){
    let sum=p+q
    let diff=p-q
    let prod=p*q
    let quotient=p/q
    let rem=p%q
    return [sum,diff,prod,quotient,rem]
}
let result=calculator(4,2)
console.log(typeof result)
console.log(result)
console.log("Sum is ", result[0])
console.log("Difference is ", result[1])
console.log("Product is ", result[2])
console.log("Quotient is ",result[3])
console.log("Remainder is ",result[4])

//Arrays for non related values; Objects for related values
// Write a js function that returns name, mail ID , salary  of given employee
function get_EmployeeData(namevalue,mail,salaryvalue){
    return {
        name:namevalue,
        email:mail,
        salary:salaryvalue
    }
}
const employee1=get_EmployeeData("Niranjana","niranjana123@gmail.com",25000)
console.log(employee1)
console.log("Name of employee : ",employee1.name)
console.log("Email ID of employee : ", employee1.email)
console.log("Salary of employee is ",employee1.salary)

// Write a js function that returns student_id, student_name and course.
function get_StudentDetails(s_id,s_name,coursename){
    return{
        studentid:s_id,
        studentname:s_name,
        course:coursename
    }
}
let student1=get_StudentDetails(101,"Niranjana","BCA")
console.log(student1.studentid)
console.log(student1.studentname)
console.log(student1.course)*/


const product=(a,b)=>{
return a*b
};
console.log(product(5,2))

const greeings=()=>{
    return "Hello Everyone"
}
console.log(greeings())