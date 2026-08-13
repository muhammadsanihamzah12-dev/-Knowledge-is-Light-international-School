// =====================================================
// SCHOOL MANAGEMENT SYSTEM
// COMPLETE SCRIPT.JS
// Students + Fees + Attendance + Results
// =====================================================

// =====================================================
// STUDENTS
// =====================================================

let students = JSON.parse(localStorage.getItem("students")) || [];

// =====================================================
// PAGE NAVIGATION
// =====================================================

function showPage(pageName) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(function (page) {
    page.classList.add("hidden");
  });

  const page = document.getElementById(pageName);

  if (page) {
    page.classList.remove("hidden");
  }

  // Refresh page data

  if (pageName === "students") {
    displayStudents();
  }

  if (pageName === "fees") {
    loadFeeStudents();
    displayPayments();
    updateFeeSummary();
  }

  if (pageName === "attendance") {
    loadAttendanceStudents();
    displayAttendance();
    updateAttendanceSummary();
  }

  if (pageName === "results") {
    loadResultStudents();
    displayResults();
    updateResultSummary();
  }
}

// =====================================================
// ADD STUDENT
// =====================================================

function addStudent() {
  const studentId = document.getElementById("studentId").value.trim();

  const name = document.getElementById("studentName").value.trim();

  const age = document.getElementById("studentAge").value;

  const gender = document.getElementById("studentGender").value;

  const studentClass = document.getElementById("studentClass").value;

  const parentName = document.getElementById("parentName").value.trim();

  const parentPhone = document.getElementById("parentPhone").value.trim();

  const schoolFee = Number(document.getElementById("schoolFee").value);

  if (
    !studentId ||
    !name ||
    !age ||
    !gender ||
    !studentClass ||
    !parentName ||
    !parentPhone ||
    !schoolFee
  ) {
    alert("Please fill in all fields.");

    return;
  }

  const existingStudent = students.find(function (student) {
    return String(student.id) === String(studentId);
  });

  if (existingStudent) {
    alert("This Student ID already exists.");

    return;
  }

  const student = {
    id: studentId,

    name: name,

    age: Number(age),

    gender: gender,

    className: studentClass,

    parent: parentName,

    phone: parentPhone,

    fee: schoolFee,
  };

  students.push(student);

  saveStudents();

  displayStudents();

  updateDashboard();

  loadFeeStudents();

  loadAttendanceStudents();

  loadResultStudents();

  clearForm();

  alert("Student added successfully.");
}

// =====================================================
// SAVE STUDENTS
// =====================================================

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

// =====================================================
// DISPLAY STUDENTS
// =====================================================

function displayStudents() {
  const table = document.getElementById("studentTable");

  if (!table) {
    return;
  }

  const searchInput = document.getElementById("searchStudent");

  const search = searchInput ? searchInput.value.toLowerCase() : "";

  table.innerHTML = "";

  const filteredStudents = students.filter(function (student) {
    return (
      String(student.name).toLowerCase().includes(search) ||
      String(student.id).toLowerCase().includes(search)
    );
  });

  if (filteredStudents.length === 0) {
    table.innerHTML = `

            <tr>
                <td colspan="9">
                    No students found.
                </td>
            </tr>

        `;

    return;
  }

  filteredStudents.forEach(function (student) {
    const row = document.createElement("tr");

    row.innerHTML = `

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.age}</td>

            <td>${student.gender}</td>

            <td>${student.className}</td>

            <td>${student.parent}</td>

            <td>${student.phone}</td>

            <td>
                ₦${student.fee.toLocaleString()}
            </td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteStudent('${student.id}')"
                >
                    Delete
                </button>

            </td>

        `;

    table.appendChild(row);
  });
}

// =====================================================
// DELETE STUDENT
// =====================================================

function deleteStudent(id) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this student?",
  );

  if (!confirmDelete) {
    return;
  }

  students = students.filter(function (student) {
    return String(student.id) !== String(id);
  });

  saveStudents();

  displayStudents();

  updateDashboard();

  loadFeeStudents();

  loadAttendanceStudents();

  loadResultStudents();
}

// =====================================================
// CLEAR STUDENT FORM
// =====================================================

function clearForm() {
  const fields = [
    "studentId",
    "studentName",
    "studentAge",
    "studentGender",
    "studentClass",
    "parentName",
    "parentPhone",
    "schoolFee",
  ];

  fields.forEach(function (id) {
    const element = document.getElementById(id);

    if (element) {
      element.value = "";
    }
  });
}

// =====================================================
// DASHBOARD
// =====================================================

function updateDashboard() {
  const totalStudents = document.getElementById("totalStudents");

  if (totalStudents) {
    totalStudents.textContent = students.length;
  }

  const totalFees = students.reduce(function (total, student) {
    return total + Number(student.fee);
  }, 0);

  const feesCollected = document.getElementById("feesCollected");

  if (feesCollected) {
    feesCollected.textContent = `₦${totalFees.toLocaleString()}`;
  }

  const totalTeachers = document.getElementById("totalTeachers");

  if (totalTeachers) {
    totalTeachers.textContent = "0";
  }

  updateDashboardAttendance();
}

// =====================================================
// FEES
// =====================================================

let payments = JSON.parse(localStorage.getItem("payments")) || [];

// =====================================================
// LOAD FEE STUDENTS
// =====================================================

function loadFeeStudents() {
  const select = document.getElementById("feeStudent");

  if (!select) {
    return;
  }

  select.innerHTML = '<option value="">Select student</option>';

  students.forEach(function (student) {
    const option = document.createElement("option");

    option.value = student.id;

    option.textContent = `${student.id} - ${student.name}`;

    select.appendChild(option);
  });
}

// =====================================================
// LOAD STUDENT FEE
// =====================================================

function loadStudentFee() {
  const select = document.getElementById("feeStudent");

  const totalFee = document.getElementById("totalFee");

  const balance = document.getElementById("balance");

  if (!select || !totalFee || !balance) {
    return;
  }

  const studentId = select.value;

  const student = students.find(function (student) {
    return String(student.id) === String(studentId);
  });

  if (!student) {
    totalFee.value = "";

    balance.value = "";

    return;
  }

  const paid = payments
    .filter(function (payment) {
      return String(payment.studentId) === String(student.id);
    })
    .reduce(function (total, payment) {
      return total + Number(payment.amountPaid);
    }, 0);

  totalFee.value = student.fee;

  balance.value = Math.max(Number(student.fee) - paid, 0);
}

// =====================================================
// PREVIOUS PAYMENTS
// =====================================================

function getPreviousPayments() {
  const select = document.getElementById("feeStudent");

  if (!select) {
    return 0;
  }

  const studentId = select.value;

  return payments
    .filter(function (payment) {
      return String(payment.studentId) === String(studentId);
    })
    .reduce(function (total, payment) {
      return total + Number(payment.amountPaid);
    }, 0);
}

// =====================================================
// CALCULATE BALANCE
// =====================================================

function calculateBalance() {
  const totalFee = Number(document.getElementById("totalFee").value);

  const amountPaid = Number(document.getElementById("amountPaid").value);

  const previousPayments = getPreviousPayments();

  const balance = totalFee - previousPayments - amountPaid;

  const balanceInput = document.getElementById("balance");

  if (balanceInput) {
    balanceInput.value = Math.max(balance, 0);
  }
}

// =====================================================
// RECORD PAYMENT
// =====================================================

function recordPayment() {
  const studentId = document.getElementById("feeStudent").value;

  const amountPaid = Number(document.getElementById("amountPaid").value);

  if (!studentId) {
    alert("Please select a student.");

    return;
  }

  if (!amountPaid || amountPaid <= 0) {
    alert("Please enter a valid payment amount.");

    return;
  }

  const student = students.find(function (student) {
    return String(student.id) === String(studentId);
  });

  if (!student) {
    alert("Student not found.");

    return;
  }

  const previousPayments = getPreviousPayments();

  const remaining = Number(student.fee) - previousPayments;

  if (amountPaid > remaining) {
    alert(
      `Payment cannot be more than the remaining balance of ₦${remaining.toLocaleString()}`,
    );

    return;
  }

  const payment = {
    receiptNumber: "REC-" + Date.now().toString().slice(-6),

    studentId: student.id,

    studentName: student.name,

    totalFee: Number(student.fee),

    amountPaid: amountPaid,

    date: new Date().toLocaleDateString("en-NG"),
  };

  payments.push(payment);

  savePayments();

  displayPayments();

  updateFeeSummary();

  loadStudentFee();

  clearFeeForm();

  alert(
    "Payment recorded successfully.\n" + "Receipt: " + payment.receiptNumber,
  );
}

// =====================================================
// SAVE PAYMENTS
// =====================================================

function savePayments() {
  localStorage.setItem("payments", JSON.stringify(payments));
}

// =====================================================
// DISPLAY PAYMENTS
// =====================================================

function displayPayments() {
  const table = document.getElementById("feeTable");

  if (!table) {
    return;
  }

  table.innerHTML = "";

  if (payments.length === 0) {
    table.innerHTML = `

            <tr>

                <td colspan="8">
                    No payments found.
                </td>

            </tr>

        `;

    return;
  }

  payments
    .slice()
    .reverse()
    .forEach(function (payment) {
      const totalPaid = payments
        .filter(function (item) {
          return String(item.studentId) === String(payment.studentId);
        })
        .reduce(function (total, item) {
          return total + Number(item.amountPaid);
        }, 0);

      const balance = Math.max(Number(payment.totalFee) - totalPaid, 0);

      let status = "Partial";

      let statusClass = "status-partial";

      if (balance === 0) {
        status = "Paid";

        statusClass = "status-paid";
      }

      const row = document.createElement("tr");

      row.innerHTML = `

                <td>
                    ${payment.receiptNumber}
                </td>

                <td>
                    ${payment.studentName}
                </td>

                <td>
                    ₦${Number(payment.totalFee).toLocaleString()}
                </td>

                <td>
                    ₦${totalPaid.toLocaleString()}
                </td>

                <td>
                    ₦${balance.toLocaleString()}
                </td>

                <td class="${statusClass}">
                    ${status}
                </td>

                <td>
                    ${payment.date}
                </td>

                <td>

                    <button
                        class="print-btn"
                        onclick="printReceipt('${payment.receiptNumber}')"
                    >
                        Print
                    </button>

                </td>

            `;

      table.appendChild(row);
    });
}

// =====================================================
// FEE SUMMARY
// =====================================================

function updateFeeSummary() {
  const totalFees = students.reduce(function (total, student) {
    return total + Number(student.fee);
  }, 0);

  const totalPaid = payments.reduce(function (total, payment) {
    return total + Number(payment.amountPaid);
  }, 0);

  const totalBalance = Math.max(totalFees - totalPaid, 0);

  const totalFeesDisplay = document.getElementById("totalFeesDisplay");

  const totalPaidDisplay = document.getElementById("totalPaidDisplay");

  const totalBalanceDisplay = document.getElementById("totalBalanceDisplay");

  if (totalFeesDisplay) {
    totalFeesDisplay.textContent = `₦${totalFees.toLocaleString()}`;
  }

  if (totalPaidDisplay) {
    totalPaidDisplay.textContent = `₦${totalPaid.toLocaleString()}`;
  }

  if (totalBalanceDisplay) {
    totalBalanceDisplay.textContent = `₦${totalBalance.toLocaleString()}`;
  }
}

// =====================================================
// CLEAR FEE FORM
// =====================================================

function clearFeeForm() {
  const ids = ["feeStudent", "totalFee", "amountPaid", "balance"];

  ids.forEach(function (id) {
    const element = document.getElementById(id);

    if (element) {
      element.value = "";
    }
  });
}

// =====================================================
// PRINT RECEIPT
// =====================================================

function printReceipt(receiptNumber) {
  const payment = payments.find(function (payment) {
    return payment.receiptNumber === receiptNumber;
  });

  if (!payment) {
    alert("Receipt not found.");

    return;
  }

  const student = students.find(function (student) {
    return String(student.id) === String(payment.studentId);
  });

  if (!student) {
    alert("Student not found.");

    return;
  }

  const totalPaid = payments
    .filter(function (item) {
      return String(item.studentId) === String(payment.studentId);
    })
    .reduce(function (total, item) {
      return total + Number(item.amountPaid);
    }, 0);

  const balance = Math.max(Number(payment.totalFee) - totalPaid, 0);

  const receipt = window.open("", "_blank");

  receipt.document.write(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>
                School Fee Receipt
            </title>

            <style>

                body {
                    font-family: Arial;
                    padding: 40px;
                    max-width: 600px;
                    margin: auto;
                }

                h1 {
                    text-align: center;
                }

                h2 {
                    text-align: center;
                    color: #1e3a8a;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 25px;
                }

                td {
                    padding: 12px;
                    border-bottom: 1px solid #ddd;
                }

                td:first-child {
                    font-weight: bold;
                }

                .footer {
                    text-align: center;
                    margin-top: 30px;
                }

            </style>

        </head>


        <body>

            <h1>
                School Management System
            </h1>

            <h2>
                Fee Payment Receipt
            </h2>


            <table>

                <tr>
                    <td>Receipt Number</td>
                    <td>${payment.receiptNumber}</td>
                </tr>

                <tr>
                    <td>Student ID</td>
                    <td>${student.id}</td>
                </tr>

                <tr>
                    <td>Student Name</td>
                    <td>${student.name}</td>
                </tr>

                <tr>
                    <td>Class</td>
                    <td>${student.className}</td>
                </tr>

                <tr>
                    <td>Date</td>
                    <td>${payment.date}</td>
                </tr>

                <tr>
                    <td>Total Fee</td>
                    <td>
                        ₦${Number(payment.totalFee).toLocaleString()}
                    </td>
                </tr>

                <tr>
                    <td>Total Paid</td>
                    <td>
                        ₦${totalPaid.toLocaleString()}
                    </td>
                </tr>

                <tr>
                    <td>Balance</td>
                    <td>
                        ₦${balance.toLocaleString()}
                    </td>
                </tr>

            </table>


            <div class="footer">

                Thank you.

            </div>


            <script>

                window.onload = function() {
                    window.print();
                };

            <\/script>

        </body>

        </html>

    `);

  receipt.document.close();
}

// =====================================================
// ATTENDANCE
// =====================================================

let attendanceRecords =
  JSON.parse(localStorage.getItem("attendanceRecords")) || [];

// =====================================================
// LOAD ATTENDANCE STUDENTS
// =====================================================

function loadAttendanceStudents() {
  const select = document.getElementById("attendanceStudent");

  if (!select) {
    return;
  }

  select.innerHTML = '<option value="">Select student</option>';

  students.forEach(function (student) {
    const option = document.createElement("option");

    option.value = student.id;

    option.textContent = `${student.id} - ${student.name}`;

    select.appendChild(option);
  });
}

// =====================================================
// RECORD ATTENDANCE
// =====================================================

function recordAttendance() {
  const studentSelect = document.getElementById("attendanceStudent");

  const dateInput = document.getElementById("attendanceDate");

  const statusSelect = document.getElementById("attendanceStatus");

  if (!studentSelect || !dateInput || !statusSelect) {
    alert("Attendance form could not be found.");

    return;
  }

  const studentId = studentSelect.value;

  const date = dateInput.value;

  const status = statusSelect.value;

  if (!studentId) {
    alert("Please select a student.");

    return;
  }

  if (!date) {
    alert("Please select a date.");

    return;
  }

  if (!status) {
    alert("Please select Present or Absent.");

    return;
  }

  const student = students.find(function (student) {
    return String(student.id) === String(studentId);
  });

  if (!student) {
    alert("Student not found.");

    return;
  }

  const existingRecord = attendanceRecords.find(function (record) {
    return (
      String(record.studentId) === String(studentId) && record.date === date
    );
  });

  if (existingRecord) {
    alert(
      "Attendance has already been recorded for this student on this date.",
    );

    return;
  }

  const record = {
    id: Date.now(),

    studentId: student.id,

    studentName: student.name,

    className: student.className,

    date: date,

    status: status,
  };

  attendanceRecords.push(record);

  saveAttendance();

  displayAttendance();

  updateAttendanceSummary();

  updateDashboardAttendance();

  clearAttendanceForm();

  alert("Attendance saved successfully.");
}

// =====================================================
// SAVE ATTENDANCE
// =====================================================

function saveAttendance() {
  localStorage.setItem("attendanceRecords", JSON.stringify(attendanceRecords));
}

// =====================================================
// DISPLAY ATTENDANCE
// =====================================================

function displayAttendance() {
  const table = document.getElementById("attendanceTable");

  if (!table) {
    return;
  }

  const searchInput = document.getElementById("attendanceSearch");

  const search = searchInput ? searchInput.value.toLowerCase() : "";

  table.innerHTML = "";

  const filteredRecords = attendanceRecords.filter(function (record) {
    return (
      String(record.studentName).toLowerCase().includes(search) ||
      String(record.studentId).toLowerCase().includes(search)
    );
  });

  if (filteredRecords.length === 0) {
    table.innerHTML = `

            <tr>

                <td colspan="6">
                    No attendance records found.
                </td>

            </tr>

        `;

    return;
  }

  filteredRecords
    .slice()
    .reverse()
    .forEach(function (record) {
      const row = document.createElement("tr");

      const statusClass = record.status === "Present" ? "present" : "absent";

      row.innerHTML = `

                <td>
                    ${record.date}
                </td>

                <td>
                    ${record.studentId}
                </td>

                <td>
                    ${record.studentName}
                </td>

                <td>
                    ${record.className}
                </td>

                <td class="${statusClass}">
                    ${record.status}
                </td>

                <td>

                    <button
                        class="delete-attendance"
                        onclick="deleteAttendance(${record.id})"
                    >
                        Delete
                    </button>

                </td>

            `;

      table.appendChild(row);
    });
}

// =====================================================
// DELETE ATTENDANCE
// =====================================================

function deleteAttendance(id) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this attendance record?",
  );

  if (!confirmDelete) {
    return;
  }

  attendanceRecords = attendanceRecords.filter(function (record) {
    return record.id !== id;
  });

  saveAttendance();

  displayAttendance();

  updateAttendanceSummary();

  updateDashboardAttendance();
}

// =====================================================
// ATTENDANCE SUMMARY
// =====================================================

function updateAttendanceSummary() {
  const total = attendanceRecords.length;

  const present = attendanceRecords.filter(function (record) {
    return record.status === "Present";
  }).length;

  const absent = attendanceRecords.filter(function (record) {
    return record.status === "Absent";
  }).length;

  const rate = total > 0 ? Math.round((present / total) * 100) : 0;

  const totalAttendance = document.getElementById("totalAttendance");

  const totalPresent = document.getElementById("totalPresent");

  const totalAbsent = document.getElementById("totalAbsent");

  const attendanceRate = document.getElementById("attendanceRate");

  if (totalAttendance) {
    totalAttendance.textContent = total;
  }

  if (totalPresent) {
    totalPresent.textContent = present;
  }

  if (totalAbsent) {
    totalAbsent.textContent = absent;
  }

  if (attendanceRate) {
    attendanceRate.textContent = rate + "%";
  }
}

// =====================================================
// DASHBOARD ATTENDANCE
// =====================================================

function updateDashboardAttendance() {
  const dashboardAttendance = document.getElementById("attendance");

  if (!dashboardAttendance) {
    return;
  }

  const total = attendanceRecords.length;

  const present = attendanceRecords.filter(function (record) {
    return record.status === "Present";
  }).length;

  const rate = total > 0 ? Math.round((present / total) * 100) : 0;

  dashboardAttendance.textContent = rate + "%";
}

// =====================================================
// CLEAR ATTENDANCE FORM
// =====================================================

function clearAttendanceForm() {
  const student = document.getElementById("attendanceStudent");

  const date = document.getElementById("attendanceDate");

  const status = document.getElementById("attendanceStatus");

  if (student) {
    student.value = "";
  }

  if (date) {
    date.value = "";
  }

  if (status) {
    status.value = "";
  }
}

// =====================================================
// RESULTS
// =====================================================

let results = JSON.parse(localStorage.getItem("results")) || [];

// =====================================================
// LOAD RESULT STUDENTS
// =====================================================

function loadResultStudents() {
  const select = document.getElementById("resultStudent");

  if (!select) {
    return;
  }

  select.innerHTML = '<option value="">Select student</option>';

  students.forEach(function (student) {
    const option = document.createElement("option");

    option.value = student.id;

    option.textContent = `${student.id} - ${student.name}`;

    select.appendChild(option);
  });
}

// =====================================================
// CALCULATE RESULT
// =====================================================

function calculateResult() {
  const test = Number(document.getElementById("testScore").value);

  const exam = Number(document.getElementById("examScore").value);

  const total = test + exam;

  const totalInput = document.getElementById("resultTotal");

  const gradeInput = document.getElementById("resultGrade");

  if (totalInput) {
    totalInput.value = total;
  }

  let grade = "";

  if (total >= 70) {
    grade = "A";
  } else if (total >= 60) {
    grade = "B";
  } else if (total >= 50) {
    grade = "C";
  } else if (total >= 45) {
    grade = "D";
  } else if (total >= 40) {
    grade = "E";
  } else {
    grade = "F";
  }

  if (gradeInput) {
    gradeInput.value = grade;
  }
}

// =====================================================
// ADD RESULT
// =====================================================

function addResult() {
  const studentId = document.getElementById("resultStudent").value;

  const subject = document.getElementById("resultSubject").value;

  const test = Number(document.getElementById("testScore").value);

  const exam = Number(document.getElementById("examScore").value);

  if (!studentId) {
    alert("Please select a student.");

    return;
  }

  if (!subject) {
    alert("Please select a subject.");

    return;
  }

  if (test < 0 || test > 30) {
    alert("Test score must be between 0 and 30.");

    return;
  }

  if (exam < 0 || exam > 70) {
    alert("Exam score must be between 0 and 70.");

    return;
  }

  const student = students.find(function (student) {
    return String(student.id) === String(studentId);
  });

  if (!student) {
    alert("Student not found.");

    return;
  }

  const existing = results.find(function (result) {
    return (
      String(result.studentId) === String(studentId) &&
      result.subject === subject
    );
  });

  if (existing) {
    alert("This student already has a result for this subject.");

    return;
  }

  const total = test + exam;

  let grade = "";

  if (total >= 70) {
    grade = "A";
  } else if (total >= 60) {
    grade = "B";
  } else if (total >= 50) {
    grade = "C";
  } else if (total >= 45) {
    grade = "D";
  } else if (total >= 40) {
    grade = "E";
  } else {
    grade = "F";
  }

  const result = {
    id: Date.now(),

    studentId: student.id,

    studentName: student.name,

    className: student.className,

    subject: subject,

    test: test,

    exam: exam,

    total: total,

    grade: grade,
  };

  results.push(result);

  saveResults();

  displayResults();

  updateResultSummary();

  clearResultForm();

  alert("Result saved successfully.");
}

// =====================================================
// SAVE RESULTS
// =====================================================

function saveResults() {
  localStorage.setItem("results", JSON.stringify(results));
}

// =====================================================
// DISPLAY RESULTS
// =====================================================

function displayResults() {
  const table = document.getElementById("resultsTable");

  if (!table) {
    return;
  }

  const searchInput = document.getElementById("resultSearch");

  const search = searchInput ? searchInput.value.toLowerCase() : "";

  table.innerHTML = "";

  const filteredResults = results.filter(function (result) {
    return (
      String(result.studentName).toLowerCase().includes(search) ||
      String(result.studentId).toLowerCase().includes(search) ||
      String(result.subject).toLowerCase().includes(search)
    );
  });

  if (filteredResults.length === 0) {
    table.innerHTML = `

            <tr>

                <td colspan="9">
                    No results found.
                </td>

            </tr>

        `;

    return;
  }

  filteredResults
    .slice()
    .reverse()
    .forEach(function (result) {
      let gradeClass = "grade-f";

      if (result.grade === "A") {
        gradeClass = "grade-a";
      } else if (result.grade === "B") {
        gradeClass = "grade-b";
      } else if (result.grade === "C") {
        gradeClass = "grade-c";
      } else if (result.grade === "D") {
        gradeClass = "grade-d";
      }

      const row = document.createElement("tr");

      row.innerHTML = `

                <td>
                    ${result.studentId}
                </td>

                <td>
                    ${result.studentName}
                </td>

                <td>
                    ${result.className}
                </td>

                <td>
                    ${result.subject}
                </td>

                <td>
                    ${result.test}
                </td>

                <td>
                    ${result.exam}
                </td>

                <td>
                    ${result.total}
                </td>

                <td class="${gradeClass}">
                    ${result.grade}
                </td>

                <td>

                    <button
                        class="delete-result"
                        onclick="deleteResult(${result.id})"
                    >
                        Delete
                    </button>

                </td>

            `;

      table.appendChild(row);
    });
}

// =====================================================
// DELETE RESULT
// =====================================================

function deleteResult(id) {
  const confirmDelete = confirm("Are you sure you want to delete this result?");

  if (!confirmDelete) {
    return;
  }

  results = results.filter(function (result) {
    return result.id !== id;
  });

  saveResults();

  displayResults();

  updateResultSummary();
}

// =====================================================
// RESULT SUMMARY
// =====================================================

function updateResultSummary() {
  const total = results.length;

  const passed = results.filter(function (result) {
    return result.total >= 40;
  }).length;

  const failed = results.filter(function (result) {
    return result.total < 40;
  }).length;

  const totalResults = document.getElementById("totalResults");

  const totalPassed = document.getElementById("totalPassed");

  const totalFailed = document.getElementById("totalFailed");

  if (totalResults) {
    totalResults.textContent = total;
  }

  if (totalPassed) {
    totalPassed.textContent = passed;
  }

  if (totalFailed) {
    totalFailed.textContent = failed;
  }
}

// =====================================================
// CLEAR RESULT FORM
// =====================================================

function clearResultForm() {
  const ids = [
    "resultStudent",
    "resultSubject",
    "testScore",
    "examScore",
    "resultTotal",
    "resultGrade",
  ];

  ids.forEach(function (id) {
    const element = document.getElementById(id);

    if (element) {
      element.value = "";
    }
  });
}

// =====================================================
// START APPLICATION
// =====================================================

displayStudents();

updateDashboard();

loadFeeStudents();

displayPayments();

updateFeeSummary();

loadAttendanceStudents();

displayAttendance();

updateAttendanceSummary();

updateDashboardAttendance();

loadResultStudents();

displayResults();

updateResultSummary();
