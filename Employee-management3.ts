//=================================================================
// Task 1 : Employee Data
//=================================================================
interface EmpInfo {
    id: number;
    name: string;
    email: string;
    department: string;
    salary: number;
}
let empObject1: EmpInfo = {
    id: 1,
    name: "Rahul",
    email: "rahul08@email.com",
    department: "HR",
    salary: 70000
}
let empObject2: EmpInfo = {
    id: 2,
    name: "Sahil",
    email: "sahil00@email.com",
    department: "IT",
    salary: 65000
}
let empObject3: EmpInfo = {
    id: 3,
    name: "Sumit",
    email: "sumit01@email.com",
    department: "IT",
    salary: 60000
}
let empObject4: EmpInfo = {
    id: 4,
    name: "Gaurav",
    email: "gaurav05@email.com",
    department: "HR",
    salary: 75000
}
let empObject5: EmpInfo = {
    id: 5,
    name: "Vedant",
    email: "vedant05@email.com",
    department: "IT",
    salary: 70000
}
console.log(empObject1);
console.log(empObject2);
console.log(empObject3);
console.log(empObject4);
console.log(empObject5);

//===================================================================
// Task 2: Department Management
//===================================================================
let printDep = document.getElementById("printDep") as HTMLDivElement;
let selectDep = document.getElementById("selectDep") as HTMLSelectElement;

enum DepartmentDATA {
    IT = "IT",
    HR = "HR",
    Finace = "Finace",
    sales = "sales",
    Marketing = "Marketing"
}
const employeAarry: {
    employeeId: number,
    employeeName: string,
    departmant: DepartmentDATA
}[] = [
        {
            employeeId: 1,
            employeeName: "Pratiksha",
            departmant: DepartmentDATA.IT
        },
        {
            employeeId: 2,
            employeeName: "Rani",
            departmant: DepartmentDATA.HR
        },
        {
            employeeId: 3,
            employeeName: "Ashwini",
            departmant: DepartmentDATA.Finace
        }


    ];

function displyaD(): void {
    const selctdepatment = selectDep.value
    const filterData = employeAarry.filter((employee) => {
        return selctdepatment === "all" ||
            employee.departmant === selctdepatment;
    });
    printDep.innerHTML = "";
    filterData.forEach((employee) => {
        const div = document.createElement("div") as HTMLDivElement;
        div.innerHTML = `
      <p>employeeId : ${employee.employeeId}</p>
      <p>employeeName : ${employee.employeeName}</p>
      <p>departmant : ${employee.departmant}</p>
      `;
        printDep.appendChild(div);

    });

}

selectDep.addEventListener("change", displyaD);

//===================================================================
// Task 3: Salary Management
//===================================================================

function salaryMgm(): number {
    let salary: number[] = [50000, 40000, 75000, 60000];
    let totalSalary: number = salary.reduce((sum, salary) => sum + salary, 0);
    let highestSalary: number = Math.max(...salary);
    let averageSalary: number = totalSalary / salary.length;

    let num: number = 80000;
    let bonusYear: number = (num * 10) / 100;

    let anual: number = 85000
    let anuualSalary: number = 12 * anual;


    console.log("Salary : ", salary);
    console.log("Total Salary ; ", totalSalary);
    console.log("Highest Salary : ", highestSalary);
    console.log("Average Salary : ", averageSalary);
    console.log("Bonus Salary", bonusYear);
    console.log("Anuual Salary : ", anuualSalary)


    return totalSalary | highestSalary | averageSalary | bonusYear | anuualSalary;

};
salaryMgm();


//===================================================================
// Task 4: Employee Class
//===================================================================

let empId = document.getElementById("empId") as HTMLInputElement;
let empName = document.getElementById("empName") as HTMLInputElement;
let empEmail = document.getElementById("empEmail") as HTMLInputElement;
let empDept = document.getElementById("empDept") as HTMLInputElement;

let addBtn = document.getElementById("addBtn") as HTMLButtonElement

let searchEmp = document.getElementById("searchEmp") as HTMLInputElement;
let result = document.getElementById("result") as HTMLParagraphElement
let employeebody = document.getElementById("employeebody") as HTMLTableRowElement;

interface employeeInfo {
    id: number;
    name: string;
    email: string;
    department: string;
}
class EmpClass {
    addEmployees: employeeInfo[] = [];

    addEmployee(emp: employeeInfo): void {
        this.addEmployees.push(emp);
        this.displyaEmployee();

    }
    removeEmployee(id: number): void {
        this.addEmployees = this.addEmployees.filter(e => e.id !== id);
        this.displyaEmployee();
    }
    searchEmployee(id: number): employeeInfo | undefined {
        return this.addEmployees.find(e => e.id == id)
    }

    displyaEmployee(): void {
        employeebody.innerHTML = "";
        this.addEmployees.forEach(e => {
            let tr = document.createElement("tr");
            tr.innerHTML = `
             <td>${e.id}</td>
             <td>${e.name}</td>
             <td>${e.email}</td>
             <td>${e.department}</td>
             <td><button>Delete</button></td>
            `;
            tr.querySelector("button")!.onclick = () => this.removeEmployee(e.id);
            employeebody.appendChild(tr);
        });
    }
}
let manager = new EmpClass

addBtn.addEventListener("click", (event) => {
    event.preventDefault();
    manager.addEmployee({
        id: Number(empId.value),
        name: empName.value,
        email: empEmail.value,
        department: empDept.value
    });
    empId.value = "";
    empName.value = "";
    empEmail.value = "";
    empDept.value = "";
});

searchEmp.addEventListener("click", () => {
    let id = Number(empId.value);
    let emp = manager.searchEmployee(id);
    result!.innerText = emp ? emp.name + " - " + emp.email : "Employee Not Found";

});



//===================================================================
// Task 5: Getter & Setter
//===================================================================
//getter
class EmployeeSalaryG {
    private salary: number = 75000;
    get salaryA(): number {
        return this.salary
    }
}
let S111 = new EmployeeSalaryG();
console.log(S111);

//setter
class EmployeeSalary {
    private salary: number = 75000;
    set salaryA(val: number) {
        this.salary = + val
    }
}
let S11 = new EmployeeSalary();
S11.salaryA = 0
console.log(S11);


//===================================================================
// Task 6: Static Property
//===================================================================

let totalEmp = document.getElementById("totalEmp") as HTMLParagraphElement;


class Employeecount {
    static totalEmployee: number = 0
    addCount(): void {
        Employeecount.totalEmployee++;
        console.log("Employee Added");
        this.displyaEmp();
    }
    displyaEmp(): void {
        totalEmp.innerHTML = `Total Employee : ${Employeecount.totalEmployee}`;
    }
}

let E1 = new Employeecount();

(window as any).addCount = () => {
    E1.addCount();
};

let E2 = new Employeecount()
E2.addCount();

console.log(E1);
console.log(E2);


//===================================================================
// Task 7: Inheritance & Polymorphism
//===================================================================
class EmpManager {
    salary: number = 70000
};
class Developer extends EmpManager {
    extraSalary: number = 5000
    calculateSalary(): void {
        let totalSlary = this.salary + this.extraSalary
        console.log("salary calculations :", totalSlary);
    }
}
let I11 = new Developer
I11.calculateSalary();



//===================================================================
// Task 8: Type Guards
//===================================================================
//instanceof
class Manager {
    id: number;
    name: string;
    sub: string
    constructor(id: number, name: string, sub: string) {
        this.id = id;
        this.name = name;
        this.sub = sub;
    }
}
class DeveloperA {
    id: number;
    name: string;
    sub: string
    constructor(id: number, name: string, sub: string) {
        this.id = id;
        this.name = name;
        this.sub = sub;
    }
}
let I111 = new DeveloperA(1, "pratiksha", "TypeScript");
if (I111 instanceof DeveloperA) {
    console.log("this is the Developer")
};

//typeof
function datatype(data: string | number) {
    if (typeof data === "number") {
        console.log("This is Numeber");
    } else {
        console.log("This is a String")
    }
};
datatype("TypeScript")

//===================================================================
// Task 9: Employee Search
//===================================================================
let searchEmpA = document.getElementById("searchEmpA") as HTMLInputElement;
let displyEmp = document.getElementById("displyEmp") as HTMLDivElement;
interface empData {
    id: number;
    name: string;
    salary: number;
    department: string;
}
let EMP1: empData[] = [
    {
        id: 1,
        name: "Rani",
        salary: 5000,
        department: "HR"
    },
    {
        id: 2,
        name: "Ravina",
        salary: 50000,
        department: "IT"
    },
    {
        id: 3,
        name: "Sahil",
        salary: 75000,
        department: "Developer"
    },
    {
        id: 4,
        name: "Mohit",
        salary: 50000,
        department: "IT"
    }
]

function desplyaData(data: empData[]): void {
    const searchText = searchEmpA.value.toLowerCase().trim();
    const filterData = data.filter((employee) => {
        return employee.name.toLowerCase().includes(searchText);
    })
    console.log(searchText);
    displyEmp.innerHTML = "";
    filterData.forEach(e => {
        let div = document.createElement("div") as HTMLDivElement;
        div.innerHTML = `
         <h4>Id : ${e.id}</h4>
         <p>Name : ${e.name}</p>
         <p>Salary : ${e.salary}</p>
         <p>Department : ${e.department}</p>
         <br><br>
         `;
        displyEmp.appendChild(div);
    });

};

desplyaData(EMP1);
searchEmpA.addEventListener("input", () => {
    desplyaData(EMP1)
});

//===================================================================
// ask 10: DOM Integration
//===================================================================
let inputID = document.getElementById("inputID") as HTMLInputElement;
let inputname = document.getElementById("inputname") as HTMLInputElement;
let inputemail = document.getElementById("inputemail") as HTMLInputElement;
let inputsalary = document.getElementById("inputsalary") as HTMLInputElement;
let AddBtn = document.getElementById("AddBtn") as HTMLButtonElement;

let searchInput = document.getElementById("searchInput") as HTMLInputElement;

let employeeBodydata = document.getElementById("employeeBodydata") as HTMLTableRowElement;
let employeTotal = document.getElementById("employeTotal") as HTMLParagraphElement;

interface Semployee {
    id: number;
    name: string;
    email: string;
    salary: number;
}

let employeeData: Semployee[] = [];

const addEmpA = (emp: Semployee): void => {
    employeeData.push(emp);
    displayaTable();
};
const removeEmp = (id: number): void => {
    employeeData = employeeData.filter(e => e.id !== id);
    displayaTable();
}

const searchEmps = (id: number): Semployee | undefined => {
    return employeeData.find(e => e.id == id);
}
const displayaTable = (data: Semployee[] = employeeData): void => {
    employeeBodydata.innerHTML = "";
    data.forEach(emp => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
     <th>${emp.id}</th>
     <th>${emp.name}</th>
     <th>${emp.email}</th>
     <th>${emp.salary}</th>
     <th><button>remove</button></th>
    
    `;
        tr.querySelector("button")!.onclick = () => removeEmp(emp.id);
        employeeBodydata.appendChild(tr);

        employeTotal.innerHTML = `${data.length}`;
        console.log(employeTotal);
    })
}


AddBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addEmpA({
        id: Number(inputID.value),
        name: inputname.value,
        email: inputemail.value,
        salary: Number(inputsalary.value)
    });
    inputID.value = "";
    inputname.value = "";
    inputemail.value = "";
    inputsalary.value = "";
});

searchInput.addEventListener("input", () => {
    let id = Number(searchInput.value);

    let emp = searchEmps(id);

    console.log(emp);
});

