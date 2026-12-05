let fullName = document.getElementById("fullName");
let fullNameError = document.getElementById("fullNameError");

let email = document.getElementById("email");
let emailError = document.getElementById("emailError");

let phone = document.getElementById("phone");
let phoneError = document.getElementById("phoneError");

let dob = document.getElementById("dob");
let dobError = document.getElementById("dobError");

let password = document.getElementById("password");
let passwordError = document.getElementById("passwordError");

let confirmPassword = document.getElementById("confirmPassword");
let confirmPasswordError = document.getElementById("confirmPasswordError");

let userInput = JSON.parse(localStorage.getItem("users")) || [];

const signUp = () => {
  let fullNameValue = fullName.value.trim();

  if (fullNameValue === "") {
    fullNameError.textContent = "Full name is required";
    fullName.classList.add("input-error");
    fullName.classList.remove("input-success");
  } else if (fullNameValue.length < 3) {
    fullNameError.textContent = "Name must be at least 3 characters";
    fullName.classList.add("input-error");
    fullName.classList.remove("input-success");
  } else {
    fullNameError.textContent = "";
    fullName.classList.remove("input-error");
    fullName.classList.add("input-success");
  }
};
