function checkMark(event) {
    event.preventDefault();

    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    if (name.trim() === "") { // Error 5 (Line 5): Changed = to ===
        alert("Name must be filled out.");
        return false;
    }

    if (mark.trim() === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    if (isNaN(mark)) { // Error 6 (Line 9): Changed isNan() to isNaN()
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = Number(mark);

    if (mark < 0 || mark > 100) { // Error 7 (Line 14): Changed && to ||
        alert("Mark must be between 0 and 100.");
        return false;
    }

    let grade;

    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    document.getElementById("result").innerHTML = // Error 8 (Line 28): Changed getElementByID() to getElementById()
        name + " got grade " + grade;

    if (grade === "A" || grade === "B") {
        document.getElementById("result").style.color = "green"; // Error 9 (Line 30): Changed colour to color
    } else if (grade === "C") {
        document.getElementById("result").style.color = "orange";
    } else {
        document.getElementById("result").style.color = "red";
    }

    // Display Date and Time
    document.getElementById("checkTime").innerHTML =
        "Checked on: " + new Date();

    return false;
}

function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark Range</th></tr>";

    for (let i = 0; i < grades.length; i++) { // Error 10 (Line 38): Changed i = 1 to i = 0
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] +
        "</td></tr>";
    }

    tableHTML += "</table>";

    document.getElementById("tableContainer").innerHTML = tableHTML; // Error 11 (Line 42): Changed innerHtml to innerHTML
}

function randomMark() {
    let random = Math.floor(Math.random() * 101);

    document.getElementById("mark").value = random;
}
