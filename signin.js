let email = document.getElementById("email");
let emailError = document.getElementById("emailError");

let password = document.getElementById("password");
let passwordError = document.getElementById("passwordError");

let formMessage = document.getElementById("formMessage");
let signinBtn = document.getElementById("signinBtn");

let users = JSON.parse(localStorage.getItem("users")) || [];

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

const signIn = () => {
  let emailValue = email.value.trim().toLowerCase();
  let passwordValue = password.value;

  if (emailValue === "") {
    emailError.textContent = "Email is required!";
    email.classList.add("input-error");
  } else {
    emailError.textContent = "";
    email.classList.remove("input-error");
  }

  if (passwordValue === "") {
    passwordError.textContent = "Password is required!";
    password.classList.add("input-error");
  } else {
    passwordError.textContent = "";
    password.classList.remove("input-error");
  }

  setTimeout(() => {
    emailError.textContent = "";
    passwordError.textContent = "";
    email.classList.remove("input-error");
    password.classList.remove("input-error");
  }, 3000);

  if (emailValue === "" || passwordValue === "") {
    return;
  }

  let foundUser = users.find(function (user) {
    return user.email === emailValue && user.password === passwordValue;
  });

  if (!foundUser) {
    formMessage.textContent = "Email or password is incorrect";
    formMessage.classList.remove("hidden", "success");
    formMessage.classList.add("fail");

    setTimeout(() => {
      formMessage.classList.add("hidden");
    }, 3000);
    return;
  }

  signinBtn.classList.add("loading");
  signinBtn.textContent = "Signing in...";

  localStorage.setItem("currentUser", JSON.stringify(foundUser));

  email.value = "";
  password.value = "";
  password.type = "password";
  togglePassword.textContent = "Show";

  setTimeout(() => {
    signinBtn.classList.remove("loading");
    signinBtn.textContent = "Sign in";
    window.location.href = "index.html";
  }, 2000);
};
