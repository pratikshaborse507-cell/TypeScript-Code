let empTolal = document.getElementById("empTolal") as HTMLParagraphElement;
let aunalSlary = document.getElementById("aunalSlary") as HTMLParagraphElement;
let empReportBoby = document.getElementById("empReportBoby") as HTMLTableRowElement;

enum DepaetmentType {
    IT = "IT",
    HR = "HR",
    Finace = "Finace",
    sales = "sales",
    Marketing = "Marketing"

}
const Employeeall: {
    id: number;
    name: string;
    monthysalary: number;
    annualsalary: number;
    type: DepaetmentType;
}[] = [
        {
            id: 1,
            name: "Pratiksha",
            monthysalary: 50000,
            annualsalary: 0,
            type: DepaetmentType.HR
        },
        {
            id: 2,
            name: "Rohit",
            monthysalary: 55000,
            annualsalary: 0,
            type: DepaetmentType.IT
        },
        {
            id: 3,
            name: "Ashwini",
            monthysalary: 75000,
            annualsalary: 0,
            type: DepaetmentType.Marketing
        },
        {
            id: 4,
            name: "Mohit",
            monthysalary: 70000,
            annualsalary: 0,
            type: DepaetmentType.HR
        },
        {
            id: 5,
            name: "Nikhil",
            monthysalary: 45000,
            annualsalary: 0,
            type: DepaetmentType.Finace
        },
    ];

function disaplyEmp(): void {

    Employeeall.forEach((annual) => {
        annual.annualsalary = annual.monthysalary * 12
    });

    let totalannual = Employeeall.reduce((sum , max) =>{
        return sum + max.annualsalary
    },0);
    aunalSlary.innerText = `${totalannual}` ;


    empReportBoby.innerHTML = "";
    Employeeall.forEach((emp) => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
    <td>${emp.id}</td>
    <td>${emp.name}</td>
    <td>${emp.monthysalary}</td>
    <td>${emp.annualsalary}</td>
    <td>${emp.type}</td>
    `;
        empReportBoby.appendChild(tr);
        empTolal.innerText = `${Employeeall.length}`
    });

}
disaplyEmp()