
const counterValue = document.getElementById("counterValue");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

function updateCounter() {
  counterValue.textContent = count;

  if (count > 0) {
    counterValue.style.color = "green";
  } else {
    counterValue.style.color = "red";
  }
}

increaseBtn.addEventListener("click", function () {
  count++;
  updateCounter();
});

decreaseBtn.addEventListener("click", function () {
  if (count > 0) {
    count--;
    updateCounter();
  }
});

resetBtn.addEventListener("click", function () {
  count = 0;
  updateCounter();
});

updateCounter();

const converterInput = document.getElementById("converterInput");
const converterType = document.getElementById("converterType");
const convertBtn = document.getElementById("convertBtn");
const converterResult = document.getElementById("converterResult");

convertBtn.addEventListener("click", function () {
  const text = converterInput.value.trim();

  if (text === "") {
    showMessage(converterResult, "Error: Please enter a value.", "red");
    return;
  }

  const value = Number(text);

  if (!Number.isFinite(value)) {
    showMessage(converterResult, "Error: Please enter a valid number.", "red");
    return;
  }

  let result;
  let message;

  switch (converterType.value) {
    case "kmToMiles":
      result = value * 0.621371;
      message = value + " km = " + result.toFixed(2) + " miles";
      break;

    case "cToF":
      result = (value * 9) / 5 + 32;
      message = value + " °C = " + result.toFixed(2) + " °F";
      break;

    case "kgToLbs":
      result = value * 2.20462;
      message = value + " kg = " + result.toFixed(2) + " lbs";
      break;

    default:
      showMessage(converterResult, "Error: Please select a valid conversion.", "red");
      return;
  }

  showMessage(converterResult, message, "green");
});

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const calcResult = document.getElementById("calcResult");
const calcButtons = document.querySelectorAll(".calc-btn");

calcButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const text1 = num1Input.value.trim();
    const text2 = num2Input.value.trim();

    if (
      text1 === "" ||
      text2 === "" ||
      !Number.isFinite(Number(text1)) ||
      !Number.isFinite(Number(text2))
    ) {
      showMessage(calcResult, "Error: Enter two valid numbers.", "red");
      return;
    }

    const a = Number(text1);
    const b = Number(text2);
    const operation = button.getAttribute("data-op");

    let answer;

    if (operation === "add") {
      answer = a + b;
    } else if (operation === "subtract") {
      answer = a - b;
    } else if (operation === "multiply") {
      answer = a * b;
    } else if (operation === "divide") {
      if (b === 0) {
        showMessage(calcResult, "Error: Cannot divide by zero.", "red");
        return;
      }

      answer = a / b;
    } else {
      showMessage(calcResult, "Error: Invalid operation.", "red");
      return;
    }

    if (!Number.isFinite(answer)) {
      showMessage(calcResult, "Error: Result is too large.", "red");
      return;
    }

    showMessage(
      calcResult,
      "Result: " + Math.round(answer * 100) / 100,
      "green"
    );
  });
});

const weightInput = document.getElementById("weightInput");
const heightInput = document.getElementById("heightInput");
const bmiBtn = document.getElementById("bmiBtn");
const bmiResult = document.getElementById("bmiResult");

bmiBtn.addEventListener("click", function () {
  const weightText = weightInput.value.trim();
  const heightText = heightInput.value.trim();

  if (
    weightText === "" ||
    heightText === "" ||
    !Number.isFinite(Number(weightText)) ||
    !Number.isFinite(Number(heightText)) ||
    Number(weightText) <= 0 ||
    Number(heightText) <= 0
  ) {
    showMessage(bmiResult, "Error: Enter valid weight and height.", "red");
    return;
  }

  const weightKg = Number(weightText);
  const heightM = Number(heightText) / 100;

  const bmi = weightKg / (heightM * heightM);

  if (!Number.isFinite(bmi)) {
    showMessage(bmiResult, "Error: Please enter realistic measurements.", "red");
    return;
  }

  showMessage(bmiResult, "BMI: " + bmi.toFixed(2), "green");
});

function showMessage(element, message, color) {
  element.textContent = message;
  element.style.color = color;
}

const regForm = document.getElementById("regForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const age = document.getElementById("age");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const genderRadios = document.querySelectorAll('input[name="gender"]');
const genderError = document.getElementById("genderError");
const terms = document.getElementById("terms");
const formSummary = document.getElementById("formSummary");
const formResetBtn = document.getElementById("formResetBtn");

function setInvalid(input, errorId, message) {
  input.classList.remove("is-valid");
  input.classList.add("is-invalid");

  document.getElementById(errorId).textContent = message;

  return false;
}

function setValid(input, errorId) {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");

  document.getElementById(errorId).textContent = "";

  return true;
}

function validateFullName() {
  const value = fullName.value.trim();

  if (value === "") {
    return setInvalid(fullName, "fullNameError", "Full name is required.");
  }

  if (!/^[A-Za-z ]+$/.test(value)) {
    return setInvalid(fullName, "fullNameError", "Use letters and spaces only.");
  }

  if (value.length < 3) {
    return setInvalid(fullName, "fullNameError", "Name must be at least 3 characters.");
  }

  return setValid(fullName, "fullNameError");
}

function validateEmail() {
  const value = email.value.trim();

  if (value === "") {
    return setInvalid(email, "emailError", "Email is required.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return setInvalid(email, "emailError", "Enter a valid email address.");
  }

  return setValid(email, "emailError");
}

function validatePhone() {
  const value = phone.value.trim();

  if (value === "") {
    return setInvalid(phone, "phoneError", "Phone number is required.");
  }

  if (!/^[0-9]{11}$/.test(value)) {
    return setInvalid(phone, "phoneError", "Phone must be exactly 11 digits.");
  }

  return setValid(phone, "phoneError");
}

function validateAge() {
  const value = age.value.trim();

  if (value === "") {
    return setInvalid(age, "ageError", "Age is required.");
  }

  if (!/^[0-9]+$/.test(value)) {
    return setInvalid(age, "ageError", "Age must be a whole number.");
  }

  if (Number(value) < 16 || Number(value) > 60) {
    return setInvalid(age, "ageError", "Age must be between 16 and 60.");
  }

  return setValid(age, "ageError");
}

function validatePassword() {
  const value = password.value;

  if (value === "") {
    return setInvalid(password, "passwordError", "Password is required.");
  }

  if (value.length < 8) {
    return setInvalid(password, "passwordError", "Password must be at least 8 characters.");
  }

  if (!/[A-Z]/.test(value)) {
    return setInvalid(password, "passwordError", "Include at least one uppercase letter.");
  }

  if (!/[a-z]/.test(value)) {
    return setInvalid(password, "passwordError", "Include at least one lowercase letter.");
  }

  if (!/[0-9]/.test(value)) {
    return setInvalid(password, "passwordError", "Include at least one number.");
  }

  return setValid(password, "passwordError");
}

function validateConfirmPassword() {
  if (confirmPassword.value === "") {
    return setInvalid(
      confirmPassword,
      "confirmPasswordError",
      "Please confirm your password."
    );
  }

  if (confirmPassword.value !== password.value) {
    return setInvalid(
      confirmPassword,
      "confirmPasswordError",
      "Passwords do not match."
    );
  }

  return setValid(confirmPassword, "confirmPasswordError");
}

function validateGender() {
  let selected = false;

  genderRadios.forEach(function (radio) {
    if (radio.checked) {
      selected = true;
    }
  });

  if (!selected) {
    genderError.textContent = "Please select a gender.";
    genderError.classList.remove("d-none");
    return false;
  }

  genderError.textContent = "";
  genderError.classList.add("d-none");

  return true;
}

function validateTerms() {
  if (!terms.checked) {
    return setInvalid(terms, "termsError", "You must accept the terms.");
  }

  return setValid(terms, "termsError");
}

regForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const results = [
    validateFullName(),
    validateEmail(),
    validatePhone(),
    validateAge(),
    validatePassword(),
    validateConfirmPassword(),
    validateGender(),
    validateTerms()
  ];

  const allValid = results.every(function (result) {
    return result === true;
  });

  if (allValid) {
    showSummary();
  } else {
    formSummary.textContent = "";
  }
});

function showSummary() {
  let selectedGender = "";

  genderRadios.forEach(function (radio) {
    if (radio.checked) {
      selectedGender = radio.value;
    }
  });

  formSummary.textContent = "";

  const box = document.createElement("div");
  box.className = "alert alert-success";

  const heading = document.createElement("h5");
  heading.textContent = "Registration Successful!";

  box.appendChild(heading);

  const details = [
    ["Full Name", fullName.value.trim()],
    ["Email", email.value.trim()],
    ["Phone", phone.value.trim()],
    ["Age", age.value.trim()],
    ["Gender", selectedGender]
  ];

  details.forEach(function (pair) {
    const line = document.createElement("p");

    line.className = "mb-1";
    line.textContent = pair[0] + ": " + pair[1];

    box.appendChild(line);
  });

  formSummary.appendChild(box);
}

formResetBtn.addEventListener("click", function () {
  regForm.reset();

  const allInputs = regForm.querySelectorAll("input");

  allInputs.forEach(function (input) {
    input.classList.remove("is-valid", "is-invalid");
  });

  const errorMessages = regForm.querySelectorAll(".invalid-feedback");

  errorMessages.forEach(function (error) {
    error.textContent = "";
  });

  genderError.textContent = "";
  genderError.classList.add("d-none");

  formSummary.textContent = "";
});


