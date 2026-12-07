let fullName = document.getElementById("fullName");
let fullNameError = document.getElementById("fullNameError");

let email = document.getElementById("email");
let emailError = document.getElementById("emailError");

let phone = document.getElementById("phone");
let phoneError = document.getElementById("phoneError");

let dob = document.getElementById("dob");
let dobError = document.getElementById("dobError");

let gender = document.getElementById("gender");
let genderError = document.getElementById("genderError");

let password = document.getElementById("password");
let passwordError = document.getElementById("passwordError");

let confirmPassword = document.getElementById("confirmPassword");
let confirmPasswordError = document.getElementById("confirmPasswordError");

let terms = document.getElementById("terms");
let termsError = document.getElementById("termsError");

let formMessage = document.getElementById("formMessage");

let signupBtn = document.getElementById("signupBtn");

let userInput = JSON.parse(localStorage.getItem("users")) || [];

let togglePassword = document.getElementById("togglePassword");
const show = () => {
  if (password.type === "password") {
    password.type = "text";
    togglePassword.textContent = "Hide";
  } else {
    password.type = "password";
    togglePassword.textContent = "Show";
  }
};

togglePassword.onclick = show;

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

  let emailValue = email.value.trim().toLowerCase();
  let emailPattern = /^\S+@\S+\.\S+$/;

  if (emailValue === "") {
    emailError.textContent = "Email is required!";
    email.classList.add("input-error");
    email.classList.remove("input-success");
  } else if (!emailPattern.test(emailValue)) {
    emailError.textContent = "Enter a valid email address";
    email.classList.add("input-error");
    email.classList.remove("input-success");
  } else {
    emailError.textContent = "";
    email.classList.remove("input-error");
    email.classList.add("input-success");
  }

  let phoneValue = phone.value.trim();
  let phonePattern = /^[0-9]+$/;

  if (phoneValue === "") {
    phoneError.textContent = "Phone Number is required!";
    phone.classList.add("input-error");
    phone.classList.remove("input-success");
  } else if (!phonePattern.test(phoneValue)) {
    phoneError.textContent = "Phone number must contain digits only";
    phone.classList.add("input-error");
    phone.classList.remove("input-success");
  } else if (phoneValue.length !== 11) {
    phoneError.textContent = "Phone number must be 11 digits";
    phone.classList.add("input-error");
    phone.classList.remove("input-success");
  } else {
    phoneError.textContent = "";
    phone.classList.remove("input-error");
    phone.classList.add("input-success");
  }

  let dobValue = dob.value;

  if (dobValue === "") {
    dobError.textContent = "Date of birth is required";
    dob.classList.add("input-error");
    dob.classList.remove("input-success");
  } else if (new Date(dobValue) > new Date()) {
    dobError.textContent = "Date of birth cannot be in the future";
    dob.classList.add("input-error");
    dob.classList.remove("input-success");
  } else {
    dobError.textContent = "";
    dob.classList.remove("input-error");
    dob.classList.add("input-success");
  }

  let genderValue = gender.value;

  if (genderValue === "") {
    genderError.textContent = "Please select your gender";
    gender.classList.add("input-error");
    gender.classList.remove("input-success");
  } else {
    genderError.textContent = "";
    gender.classList.remove("input-error");
    gender.classList.add("input-success");
  }

  let passwordValue = password.value;
  let capitalPattern = /[A-Z]/;
  let numberPattern = /[0-9]/;

  if (passwordValue === "") {
    passwordError.textContent = "Password is required";
    password.classList.add("input-error");
    password.classList.remove("input-success");
  } else if (passwordValue.length < 8) {
    passwordError.textContent = "Password must be at least 8 characters";
    password.classList.add("input-error");
    password.classList.remove("input-success");
  } else if (!capitalPattern.test(passwordValue)) {
    passwordError.textContent =
      "Password must have at least one capital letter";
    password.classList.add("input-error");
    password.classList.remove("input-success");
  } else if (!numberPattern.test(passwordValue)) {
    passwordError.textContent = "Password must have at least one number";
    password.classList.add("input-error");
    password.classList.remove("input-success");
  } else {
    passwordError.textContent = "";
    password.classList.remove("input-error");
    password.classList.add("input-success");
  }

  let confirmPasswordValue = confirmPassword.value;

  if (confirmPasswordValue === "") {
    confirmPasswordError.textContent = "Please confirm your password";
    confirmPassword.classList.add("input-error");
    confirmPassword.classList.remove("input-success");
  } else if (confirmPasswordValue !== passwordValue) {
    confirmPasswordError.textContent = "Passwords do not match";
    confirmPassword.classList.add("input-error");
    confirmPassword.classList.remove("input-success");
  } else {
    confirmPasswordError.textContent = "";
    confirmPassword.classList.remove("input-error");
    confirmPassword.classList.add("input-success");
  }

  if (!terms.checked) {
    termsError.textContent = "You must agree to the terms";
  } else {
    termsError.textContent = "";
  }

  setTimeout(() => {
    fullNameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    dobError.textContent = "";
    genderError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    termsError.textContent = "";

    fullName.classList.remove("input-error");
    email.classList.remove("input-error");
    phone.classList.remove("input-error");
    dob.classList.remove("input-error");
    gender.classList.remove("input-error");
    password.classList.remove("input-error");
    confirmPassword.classList.remove("input-error");
    terms.classList.remove("input-error");
  }, 3000);

  if (document.querySelector(".input-error") || !terms.checked) {
    return;
  }

  let emailExist = userInput.some(function (user) {
    return user.email === emailValue;
  });

  if (emailExist) {
    emailError.textContent = "This email is already registered";
    email.classList.add("input-error");
    return;
  }

  signupBtn.classList.add("loading");
  signupBtn.textContent = "Creating account...";

  userInput.push({
    fullName: fullNameValue,
    email: emailValue,
    phone: phoneValue,
    dob: dobValue,
    gender: genderValue,
    password: passwordValue,
  });
  localStorage.setItem("users", JSON.stringify(userInput));

  displayUsers();

  formMessage.textContent =
    "Account created successfully! Taking you to sign in...";
  formMessage.classList.remove("hidden");
  formMessage.classList.add("success");

  fullName.value = "";
  email.value = "";
  phone.value = "";
  dob.value = "";
  gender.value = "";
  password.value = "";
  confirmPassword.value = "";
  terms.checked = false;

  fullName.classList.remove("input-success");
  email.classList.remove("input-success");
  phone.classList.remove("input-success");
  dob.classList.remove("input-success");
  gender.classList.remove("input-success");
  password.classList.remove("input-success");
  confirmPassword.classList.remove("input-success");

  setTimeout(() => {
    signupBtn.classList.remove("loading");
    signupBtn.textContent = "Create account";
    window.location.href = "signin.html";
  }, 3000);
};

let userList = document.getElementById("userList");

const displayUsers = () => {
  userList.innerHTML = "";

  if (userInput.length === 0) {
    userList.innerHTML = "<p class='empty'>No accounts yet</p>";
    return;
  }

  userInput.forEach(function (user, index) {
    userList.innerHTML += `
      <div class="user-item">
        <div>
          <strong>${user.fullName}</strong>
          <span>${user.email}</span>
        </div>
        <button type="button" class="btn-delete" onclick="deleteUser(${index})">Delete</button>
      </div>`;
  });
};

const deleteUser = (index) => {
  userInput.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(userInput));
  displayUsers();
};

displayUsers();
