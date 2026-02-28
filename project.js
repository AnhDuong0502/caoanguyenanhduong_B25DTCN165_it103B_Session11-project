let studentList = [
  { id: 1, name: "Nguyen Van A", age: 18, gpa: 6.66, status: "active" },
  { id: 2, name: "Nguyen Van b", age: 19, gpa: 8.66, status: "active" },
  { id: 3, name: "Nguyen Van c", age: 18, gpa: 9.66, status: "active" },
  { id: 4, name: "Tran Van D", age: 20, gpa: 7.5, status: "active" },
  { id: 5, name: "Le Thi E", age: 18, gpa: 8.2, status: "inactive" }
];

let index = 6;

const showMenu = () => {
  let choice = +prompt(`===== STUDENT MANAGEMENT SYSTEM =====

1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit

Enter your choice:`);

  return choice;
};

// CASE 1
const createdStudent = () => {
  let name = prompt("Enter name:");

  if (!name || /\d/.test(name)) return alert("Invalid name!");

  let age = +prompt("Enter age:");
  if (isNaN(age) || age < 0 || age > 100) return alert("Invalid age!");

  let gpa = +prompt("Enter GPA (0.0 - 10.0):");
  if (isNaN(gpa) || gpa < 0 || gpa > 10) return alert("Invalid GPA!");

  let student = {
    id: index++,
    name,
    age,
    gpa,
    status: "active"
  };

  studentList.push(student);

  alert(`Student created successfully!
ID: ${student.id}
Name: ${student.name}
Age: ${student.age}
GPA: ${student.gpa}
Status: ${student.status}`);
};

// CASE 2
const readAllStudent = () => {
  if (studentList.length === 0) return alert("No students found!");

  let info = studentList.map(
    s => `ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}`
  ).join("\n");

  alert(`Found:\n${info}`);
};

// CASE 3
const filterallstudent = () => {
  let list = studentList.filter(s => s.gpa > 8.0);

  let result = list.map(
    s => `ID: ${s.id} | Name: ${s.name} | GPA: ${s.gpa}`
  ).join("\n");

  alert(result ? `Scholarship students:\n${result}` : "No students found!");
};

// CASE 4
const updateStudent = () => {
  let id = +prompt("Enter ID to update:");
  let student = studentList.find(s => s.id === id);

  if (!student) return alert("Not found!");

  alert(`Found:
ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}

Leave blank to keep current value.`);

  let name = prompt("New name:");
  let gpa = prompt("New GPA:");

  if (name !== "") student.name = name;
  if (gpa !== "") student.gpa = +gpa;

  alert("Update success!");
};

// CASE 5
const deleteStudent = () => {
  let id = +prompt("Enter ID to delete:");
  let indexFind = studentList.findIndex(s => s.id === id);

  if (indexFind === -1) return alert("Not found!");

  let s = studentList[indexFind];

  let confirmDelete = prompt(`Are you sure you want to delete?
ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}

Type "yes" to confirm:`);

  if (confirmDelete === "yes") {
    studentList.splice(indexFind, 1);
    alert("Deleted!");
  }
};

// CASE 6
const complianceCheck = () => {
  let minors = studentList.filter(s => s.age < 18);
  let inactive = studentList.filter(s => s.status !== "active");

  let result = `===== COMPLIANCE VERIFICATION =====

Has at least one student under 18: ${minors.length > 0 ? "YES" : "NO"}`;

  if (minors.length > 0) {
    result += `\nMinors found:`;
    minors.forEach(s => result += `\n→ ${s.name} (Age: ${s.age})`);
  }

  result += `\n\nAll students have "active" status: ${inactive.length === 0 ? "YES" : "NO"}`;

  if (inactive.length > 0) {
    result += `\nInactive students:`;
    inactive.forEach(s => result += `\n→ ${s.name} (Status: ${s.status})`);
  }

  alert(result);
};

// CASE 7
const academicStats = () => {
  let total = studentList.length;
  let sum = studentList.reduce((acc, s) => acc + s.gpa, 0);
  let avg = (sum / total).toFixed(2);

  let max = studentList.reduce((a, b) => a.gpa > b.gpa ? a : b);
  let min = studentList.reduce((a, b) => a.gpa < b.gpa ? a : b);

  alert(`===== ACADEMIC STATISTICS =====

Total students : ${total}
Total GPA sum  : ${sum.toFixed(2)}
Average GPA    : ${avg}

Highest GPA: ${max.name} (${max.gpa})
Lowest GPA : ${min.name} (${min.gpa})`);
};

// CASE 8
const normalizeData = () => {
  let result = studentList.map(s => 
    `ID: ${s.id} | Name: ${s.name.toUpperCase()} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}`
  ).join("\n");

  alert(`===== NORMALIZED DATA (UPPERCASE NAMES) =====
-----------------------------------------
${result}
-----------------------------------------
Total: ${studentList.length} student(s)`);
};

// MAIN
const main = () => {
  let condition = true;

  while (condition) {
    switch (showMenu()) {
      case 1: createdStudent(); break;
      case 2: readAllStudent(); break;
      case 3: filterallstudent(); break;
      case 4: updateStudent(); break;
      case 5: deleteStudent(); break;
      case 6: complianceCheck(); break;
      case 7: academicStats(); break;
      case 8: normalizeData(); break;

      case 0:
        alert("See you later!");
        condition = false;
        break;

      default:
        alert("Lua chon khong hop le!!!");
    }
  }
};

main();