class Employee{
    #salary
    constructor(emp_id,joblevel,salary){
        this.emp_id=emp_id;
        this.joblevel=joblevel;
        this.#salary=salary;
    }
    getIncrementedSalary(){
        if(this.joblevel==="L1"){
            return this.#salary+1000;
        }
        else if(this.joblevel==="L2"){
            return this.#salary+2000;
        }
        else if(this.joblevel==="L3"){
            return this.#salary+5000;
        }
        else{
            return this.#salary;
        }
    }
    displayDetails(){
        console.log("Employee ID : ",this.emp_id)
        console.log("Job Level : ",this.joblevel)
        let incrementedSalary=this.getIncrementedSalary()
        if(incrementedSalary>this.#salary){
            console.log("Incremented Salary : ",incrementedSalary)
        }
        else{
            console.log("Not Qualified for Incremented Salary")
        }
    }
}
const emp1=new Employee(101,"L1",25000)
emp1.displayDetails()
const emp2=new Employee(102,"L2",30000)
emp2.displayDetails()
const emp3=new Employee(103,"L3",40000)
emp3.displayDetails()
const emp4=new Employee(104,"L4",10000)
emp4.displayDetails()
//emp1.salary=75000 //Not reflected as salary is private
emp1.joblevel="L3"
emp1.displayDetails()