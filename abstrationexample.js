/*Create a class named Student. Calculate the score of student 
and display the score and corresponding grade as below
if score>90, "A+"
if score between 80 and 90, "A"
if score between 70 and 80, "B+"
if score between 60 and 70, "C+"
if score between 50 and 60, "C"
Otherwise,"Not Qualified"

Hide the process of calculating the score and only display the total score, grade*/

class Student {
    constructor(name,marks1,marks2,marks3){
        this.name=name;
        this.marks1=marks1; 
        this.marks2=marks2;
        this.marks3=marks3;
    }
    #calculateTotalScore(){
        return this.marks1+this.marks2+this.marks3;
    }
    calculateGrade(){
        const totalScore=this.#calculateTotalScore();
        let grade;
        if(totalScore>90){
            grade="A+";
        }   
        else if(totalScore>80 && totalScore<=90){
            grade="A";
        }   
        else if(totalScore>70 && totalScore<=80){
            grade="B+";
        }
        else if(totalScore>60 && totalScore<=70){

            grade="C+";
        }   
        else{
            grade="Not Qualified";
        }
        return grade
    }
    displayScoreGrade(){    
        const totalScore=this.#calculateTotalScore();
        const grade=this.calculateGrade();
        console.log("Total Score of ",this.name," is ",totalScore);
        console.log("Grade of ",this.name," is ",grade);
    }
}
const student1=new Student("Niranjana",30,35,40);
student1.displayScoreGrade();