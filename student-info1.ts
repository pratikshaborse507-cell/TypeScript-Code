
// ====================================
//  Task 1 : Student Information
// ====================================
type StudentInfo = {
    studentName: string;
    studentID: number;
    age: number;
    email: string;
    course: string;
    isStudent: boolean;
};
var studentInfo1: StudentInfo = {
    studentName: "Pratiksha",
    studentID: 101,
    age: 18,
    email: "pratiksha@123",
    course: "IT",
    isStudent: true
}
console.log(studentInfo1);



// ====================================
//  Task 2 : Student Marks
// ====================================

var marks: number[] = [40, 50, 60, 70, 80, 90]
console.log("All Marks:", marks);

//TOtal Marks
let totalMarks: number = marks.reduce((sum, mark) => sum + mark, 0);
console.log("TOtal Marks:", totalMarks);

//Average Marks
let averageMarks: number = totalMarks / marks.length;
console.log("Average Marks:", averageMarks);

//Highest Marks
let highetMarks: number = Math.max(...marks);
console.log("Highest Marks:", highetMarks);

//Lowest Marks
let lowestMarks: number = Math.min(...marks);
console.log("Lowest Marks :", lowestMarks);


// ====================================
// Task 3: Student Type
// ====================================
type studentB = {
    studentName: string;
    studentID: number;
    age: number;
    email: string;
    course: string;
    isStudent: boolean;
}
let student1: studentB = {
    studentName: "Ashwini",
    studentID: 101,
    age: 18,
    email: "ashwini@123",
    course: "BCA",
    isStudent: true
}
let student2: studentB = {
    studentName: "Rani",
    studentID: 102,
    age: 19,
    email: "rani@123",
    course: "IT",
    isStudent: true
}
let student3: studentB = {
    studentName: "Janhavi",
    studentID: 103,
    age: 20,
    email: "janhavi@123",
    course: "IT",
    isStudent: true
}
console.log(student1);
console.log(student2);
console.log(student3);


// ====================================
// Task 4: Tuple
// ====================================
var user11: number | string;
user11 = 11;
user11 = "Pratiksha";
console.log(user11);

// ====================================
// Task 5: Enum
// ====================================
enum course {
    BCA = "BCA",
    IT = "IT",
}
type studentA = {
    email: string;
    course: course;
}
let student4: studentA = {
    email: "janhavi@123",
    course: course.IT,
}
console.log(student4);



// ====================================
// Task 6: Functions
// ====================================
function displyaMarks(): number {
    let marks: number[] = [90, 80, 70, 60, 50];
    let total: number = marks.reduce((sum, marks) => sum + marks, 0);
    let average: number = total / marks.length;
    let highest: number = Math.max(...marks);
    let lowest: number = Math.min(...marks);

    return total | average | highest | lowest;
}
displyaMarks();
console.log("Total Marks:", displyaMarks());


// ====================================
// Task 7: Student Result
// ====================================
function studentResult(): number | string {
    let marks = 60;
    if (marks >= 50) {
        return "Pass";
    } else {
        return "Fail";
    }
}
studentResult();
console.log("Student Result:", studentResult());


// ====================================
// Task 8: Student Class
// ====================================
class StudentClass {
    studentId: number;
    studentName: string;
    course: string;
    marks: number

    constructor(id: number, name: string, course: string, marks: number) {
        this.studentId = id,
            this.studentName = name,
            this.course = course,
            this.marks = marks
    }

    displayStudent() {
        console.log(this.studentId);
        console.log(this.studentName);
        console.log(this.course);
        console.log(this.marks)
    }
}
let S1 = new StudentClass(1, "Pratiksha", "BCA", 70);
let S2 = new StudentClass(2, "Ashwini", "BBA", 75)
S1.displayStudent();
S2.displayStudent();



// ====================================
// Task 9: Basic DOM Handling
// ====================================
var nameStudent = document.getElementById("studentName") as HTMLInputElement;
var nameID = document.getElementById("studentID") as HTMLInputElement;
var nameCourse = document.getElementById("studentCourse") as HTMLInputElement;
var numMarks = document.getElementById("marks") as HTMLInputElement;

var output = document.getElementById("innerBodyData") as HTMLDivElement

function addStudent() {
    let name = nameStudent.value;
    let ID = nameID.value;
    let course = nameCourse.value;
    let marks = Number(numMarks.value);

    const Student = {
        nameStudent: name,
        nameID: ID,
        nameCourse: course,
        numMarks: marks
    }

    output.innerHTML = `
<p>ID : ${Student.nameID} </p>
 <p>Name : ${Student.nameStudent} </p>
 <p>Course : ${Student.nameCourse} </p>
 <p>Marks : ${Student.numMarks} </p>
`
}



// ====================================
// 
// ====================================

let nameW:string ="pratiksha";
let last:string="Borse"
console.log(nameW.concat(last))