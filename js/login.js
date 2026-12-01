//Garren Burke - [2510158] & Xavier Hawes - [2504358] @ Thursday 1-3pm


"use strict";

/* Falls back to the default if app.js is an old copy without STUDENT_PASSWORD */
const studentPassword = typeof STUDENT_PASSWORD === "undefined" ? "password123" : STUDENT_PASSWORD;

const teacherNameRow = document.getElementById('teacherNameRow');
const teacherSubjectsRow = document.getElementById('teacherSubjectsRow');

/* One checkbox per subject; Mathematics and Information Technology start ticked */
const DEFAULT_TEACHER_SUBJECTS = ["Mathematics", "Information Technology"];
document.getElementById('teacherSubjects').innerHTML = SUBJECTS.map((subject, index) => `
    <label class="inline" for="subject${index}">
        <input type="checkbox" id="subject${index}" class="teacher-subject" value="${subject}"
               ${DEFAULT_TEACHER_SUBJECTS.includes(subject) ? "checked" : ""}>
        ${subject}
    </label>`).join("");

document.getElementById('loginUser').addEventListener('input', function() {
    const isTeacher = this.value.trim().toLowerCase() === 'teacher';
    teacherNameRow.hidden = !isTeacher;
    teacherSubjectsRow.hidden = !isTeacher;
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
        const chosen = Array.from(document.querySelectorAll('.teacher-subject:checked')).map(box => box.value);
    if (chosen.length === 0) {
    showMessage('loginResult', 'Tick at least one subject that you teach.', 'error');
    return;
}
account = { ...account, subjects: chosen };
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

    /* Add (or update) the teacher in the directory shown on the About us page */
if (account && account.role === "teacher") {
    const teachers = loadData("teachers", []);
    const existing = teachers.find(t => t.name.trim().toLowerCase() === account.name.trim().toLowerCase());
    if (existing) {
        existing.subjects = account.subjects;
    } else {
        let highest = 0;
        teachers.forEach(t => {
            const number = Number(t.id.slice(1));
            if (number > highest) highest = number;
        });
        teachers.push({ id: "t" + (highest + 1), name: account.name, subjects: account.subjects });
    }
    saveData("teachers", teachers);
}

    if (account) {
        saveSession(account);
        window.location.href = 'dashboard.html';
    } else {
        showMessage('loginResult', 'Invalid username/student name or password.', 'error');
    }
});
