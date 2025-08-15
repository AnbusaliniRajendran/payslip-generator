// 👥 Multi-user login with roles
const users = [
  { username: "sara", password: "5678", role: "admin" },
  { username: "arun", password: "1234", role: "manager" },
  { username: "meena", password: "abcd", role: "staff" }
];

function login() {
  const username = document.getElementById("adminUser").value.trim();
  const password = document.getElementById("adminPass").value.trim();

  const matchedUser = users.find(user => user.username === username && user.password === password);

  if (matchedUser) {
    document.getElementById("loginSection").style.display = "none";

    // Show main container for all roles
    document.getElementById("mainContainer").style.display = "flex";

    // Optional: role-based customization
    alert(`Welcome, ${matchedUser.username}! Role: ${matchedUser.role}`);
    loadPayslipHistory();
  } else {
    alert("Invalid credentials. Try sara / 5678 or other valid users.");
  }
}

// 🌙 Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("change", function () {
  document.body.classList.toggle("dark-mode", this.checked);
});

// 🗂️ Tab Switching Logic
document.querySelectorAll("#tabs li").forEach(tab => {
  tab.addEventListener("click", function () {
    const selectedTab = this.getAttribute("data-tab");

    document.querySelectorAll("#tabs li").forEach(t => t.classList.remove("active"));
    this.classList.add("active");

    document.querySelectorAll(".tab-section").forEach(section => {
      section.style.display = "none";
    });

    const target = document.getElementById(`${selectedTab}Tab`);
    if (target) target.style.display = "block";
  });
});

// 📸 Photo Preview
document.getElementById("photoUpload").addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const preview = document.getElementById("photoPreview");
      preview.src = e.target.result;
      preview.style.display = "block";
    };
    reader.readAsDataURL(file);
  }
});

// 📄 Handle Form Submission
document.getElementById("payrollForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const salary = parseFloat(document.getElementById("salary").value);
  const workingDays = parseInt(document.getElementById("workingDays").value);
  const presentDays = parseInt(document.getElementById("presentDays").value);
  const leaveDays = parseInt(document.getElementById("leaveDays").value);
  const additions = parseFloat(document.getElementById("additions").value);
  const deductions = parseFloat(document.getElementById("deductions").value);

  const perDaySalary = salary / workingDays;
  const earnedSalary = perDaySalary * presentDays;
  const totalSalary = earnedSalary + additions - deductions;

  const payslipData = {
    name: document.getElementById("name").value,
    role: document.getElementById("role").value,
    empId: document.getElementById("empId").value,
    month: document.getElementById("payrollMonth").value,
    salary: salary.toFixed(2),
    totalSalary: totalSalary.toFixed(2),
    workingDays,
    presentDays,
    leaveDays,
    additions: additions.toFixed(2),
    deductions: deductions.toFixed(2)
  };

  let history = JSON.parse(localStorage.getItem("payslipHistory")) || [];
  history.push(payslipData);
  localStorage.setItem("payslipHistory", JSON.stringify(history));

  displayPayslip(payslipData);
  loadPayslipHistory();
});

// 📄 Display Payslip
function displayPayslip(data) {
  const payslipHTML = `
    <div id="payslipContent">
      <h2>Payslip for ${data.month}</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Role:</strong> ${data.role}</p>
      <p><strong>Employee ID:</strong> ${data.empId}</p>
      <p><strong>Basic Salary:</strong> ₹${data.salary}</p>
      <p><strong>Total Salary:</strong> ₹${data.totalSalary}</p>
      <p><strong>Working Days:</strong> ${data.workingDays}</p>
      <p><strong>Present Days:</strong> ${data.presentDays}</p>
      <p><strong>Leave Days:</strong> ${data.leaveDays}</p>
      <p><strong>Additions:</strong> ₹${data.additions}</p>
      <p><strong>Deductions:</strong> ₹${data.deductions}</p>
    </div>
  `;
  document.getElementById("payslipSection").innerHTML = payslipHTML;
}

// 📥 Download PDF
function downloadPDF() {
  const element = document.getElementById("payslipContent");
  if (!element) {
    alert("Please generate a payslip first.");
    return;
  }
  html2pdf().from(element).save("Payslip.pdf");
}

// 📚 Load Payslip History
function loadPayslipHistory() {
  const history = JSON.parse(localStorage.getItem("payslipHistory")) || [];
  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  history.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `
      <strong>${item.name}</strong> (${item.empId}) - ${item.month}
      <br><small>₹${item.totalSalary}</small>
    `;
    div.onclick = () => displayPayslip(item);
    historyList.appendChild(div);
  });
}
