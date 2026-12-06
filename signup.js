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

  let emailValue = email.value.trim();
  let emailPattern = /^\S+@\S+\.\S+$/;

  if (emailValue === "") {
    emailError.textContent = "Email is required!";
    email.classList.add("input-error");
    email.classList.remove("input-success")
  } else if (!emailPattern.test(emailValue)) {
    emailError.textContent = "Enter a valid email address";
    email.classList.add("input-error");
    email.classList.remove("input-success");
  } else {
    emailError.textContent = "";
    email.classList.add("input-success");
    email.classList.remove("input-error");
  }

  let phoneValue = phone.value.trim();
  let phonePattern = /^[0-9]+$/;

  if (phoneValue === "") {
    phoneError.textContent = "Phone Number is required!";
    phone.classList.add("input-error");
    phone.classList.remove("input-succes");
  } else if (phonePattern.test(phoneValue)) {
    phoneError.textContent = "Enter a valid phone number";
    phone.classList.add("input-error");
    phone.classList.remove("input-success");
  } else if (phoneValue.length !== 11) {
    phoneError.textContent = "Enter a valid phone number of 11 digits";
    phone.classList.add("input-error");
    phone.classList.remove("input-success");
  } else {
    phoneError.textContent = "";
    phone.classList.add("input-success");
    phone.classList.remove("input-error");
  }
};
