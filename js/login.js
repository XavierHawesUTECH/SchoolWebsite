//Garren Burke - [2510158] & Xavier Hawes - [2504358] @ Thursday 1-3pm


"use strict";

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('loginUser').value;
    const password = document.getElementById('loginPass').value;

    let account = ACCOUNTS.find(acc => acc.username === username && acc.password === password);

    /* Not a staff account: try a registered student's name (case-insensitive) */
    if (!account && password === STUDENT_PASSWORD) {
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

    if (account) {
        saveSession(account);
        window.location.href = 'dashboard.html';
    } else {
        showMessage('loginResult', 'Invalid username/student name or password.', 'error');
    }
});
