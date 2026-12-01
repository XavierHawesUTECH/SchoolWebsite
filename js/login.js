//Garren Burke - [2510158] & Xavier Hawes - [2504358] @ Thursday 1-3pm


"use strict";

/* Falls back to the default if app.js is an old copy without STUDENT_PASSWORD */
const studentPassword = typeof STUDENT_PASSWORD === "undefined" ? "password123" : STUDENT_PASSWORD;

/* Show the "Your name" box when the teacher account is being used */
const teacherNameRow = document.getElementById('teacherNameRow');
document.getElementById('loginUser').addEventListener('input', function() {
    teacherNameRow.hidden = this.value.trim().toLowerCase() !== 'teacher';
});

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('loginUser').value;
    const password = document.getElementById('loginPass').value;

    let account = ACCOUNTS.find(acc => acc.username === username && acc.password === password);

    /* Not a staff account: try a registered student's name (case-insensitive) */
    if (!account && password === studentPassword) {
        const typed = username.trim().toLowerCase();
        const student = loadData("students", []).find(s => s.name.trim().toLowerCase() === typed);
        if (student) {
            account = {
                username: student.id,
                role: "student",
                name: student.name,
                teacherId: "",
                studentId: student.id,
            };
        }
    }

    /* Teachers can sign in under their own name */
    if (account && account.role === "teacher") {
        const typedName = document.getElementById('teacherName').value.trim();
        if (typedName !== "") {
            try {
                account = { ...account, name: requireName(typedName, "Your name") };
            } catch (error) {
                showMessage('loginResult', error.message, 'error');
                return;
            }
        }
    }

    if (account) {
        saveSession(account);
        window.location.href = 'dashboard.html';
    } else {
        showMessage('loginResult', 'Invalid username/student name or password.', 'error');
    }
});
