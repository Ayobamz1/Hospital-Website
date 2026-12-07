// ----- who is logged in? -----
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
  window.location.href = "signup.html";
}

// ----- show the name -----
let userName = document.getElementById("userName");
let userAvatar = document.getElementById("userAvatar");
let welcomeName = document.getElementById("welcomeName");

userName.textContent = currentUser.fullName;
welcomeName.textContent = currentUser.fullName;
userAvatar.textContent = currentUser.fullName[0];

// ----- log out -----
const logout = () => {
  localStorage.removeItem("currentUser");
  window.location.href = "signin.html";
};

// ----- mobile menu -----
let navLinks = document.getElementById("navLinks");

const toggleMenu = () => {
  navLinks.classList.toggle("open");
};

// ----- appointment form -----
let apptDepartment = document.getElementById("apptDepartment");
let apptDate = document.getElementById("apptDate");
let apptTime = document.getElementById("apptTime");
let appointmentMessage = document.getElementById("appointmentMessage");

const bookAppointment = () => {
  if (apptDepartment.value === "" || apptDate.value === "" || apptTime.value === "") {
    appointmentMessage.textContent = "Please fill in the department, date and time";
    appointmentMessage.classList.remove("hidden", "success");
    appointmentMessage.classList.add("fail");
  } else {
    appointmentMessage.textContent = "Appointment booked! We will confirm shortly.";
    appointmentMessage.classList.remove("hidden", "fail");
    appointmentMessage.classList.add("success");

    apptDepartment.value = "";
    apptDate.value = "";
    apptTime.value = "";
  }

  setTimeout(() => {
    appointmentMessage.classList.add("hidden");
  }, 3000);
};