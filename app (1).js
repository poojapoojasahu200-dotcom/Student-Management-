// check login




let editId = null;



if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "login.html";
}



function addStudent() {
    fetch("http://localhost:3000/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            roll: document.getElementById("roll").value,
            course: document.getElementById("course").value,
            branch: document.getElementById("branch").value
        })
    })
    .then(res => res.text())
    .then(() => {
        alert("Student Added ✅");
        loadStudents(); // refresh list
    });
}




function loadStudents() {
    fetch("http://localhost:3000/students")
    .then(res => res.json())
    .then(data => {
        display(data);
    });
}




function display(data) {
    let table = document.getElementById("table");
    table.innerHTML = "";

    data.forEach((s) => {
        table.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.roll}</td>
                <td>${s.course}</td>
                <td>${s.branch}</td>
                <td>
                    <button onclick='editStudent(${JSON.stringify(s)})'>Edit</button>
                    <button onclick="deleteStudent('${s._id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}


function editStudent(s) {
    document.getElementById("name").value = s.name;
    document.getElementById("roll").value = s.roll;
    document.getElementById("course").value = s.course;
    document.getElementById("branch").value = s.branch;

    editId = s._id;

    document.getElementById("updateBtn").style.display = "block";
}



function deleteStudent(id) {
    fetch(`http://localhost:3000/delete/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        alert("Deleted ❌");
        loadStudents();
    });
}

function updateStudent() {
    fetch(`http://localhost:3000/update/${editId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name.value,
            roll: roll.value,
            course: course.value,
            branch: branch.value
        })
    })
    .then(() => {
        alert("Updated ✅");

        document.getElementById("updateBtn").style.display = "none";

        loadStudents();
    });
}

function filterBranch(branchName) {
    if (branchName === "All") {
        display(students);
    } else {
        let filtered = students.filter(s => s.branch === branchName);
        display(filtered);
    }
}

function goToStudents() {
    window.location.href = "students.html";
}

function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
}

display(students);


loadStudents();