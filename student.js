export default class Student {// Default export of the Student class
    constructor(id, name, marks1, marks2, marks3) {
        this.id = id;
        this.name = name;
        this.marks1 = marks1;
        this.marks2 = marks2;
        this.marks3 = marks3;
    }

    getTotalMarks() {
        return this.marks1 + this.marks2 + this.marks3;
    }

    getAverageMarks() {
        return this.getTotalMarks() / 3;
    }
}

