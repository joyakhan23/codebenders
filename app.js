console.log("test");

function handleClick() {
  console.log("Button clicked");
  alert("Hello from JS");
}

function setFieldError(inputEl, errorEl, message) {
  if (!inputEl || !errorEl) return;
  errorEl.textContent = message || "";
  inputEl.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateEmail(email) {
  // simple, pragmatic email check
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function validatePassword(password) {
  // example rules: min 8 chars, at least 1 letter and 1 numberasadcsdcdsadcsadc
  const p = String(password || "");
  const hasMin = p.length >= 8;
  const hasLetter = /[A-Za-z]/.test(p);
  const hasNumber = /\d/.test(p);
  return hasMin && hasLetter && hasNumber;
}

function loginUser(email, password) {
  console.log("Login function");
  // Placeholder for real API call
  return { ok: true, user: { email } };
}

function initLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const emailEl = document.getElementById("email");
  const passwordEl = document.getElementById("password");
  const emailErrorEl = document.getElementById("emailError");
  const passwordErrorEl = document.getElementById("passwordError");
  const formErrorEl = document.getElementById("formError");
  const formSuccessEl = document.getElementById("formSuccess");
  const loginBtn = document.getElementById("loginBtn");

  function clearFormMessages() {
    if (formErrorEl) formErrorEl.textContent = "";
    if (formSuccessEl) formSuccessEl.textContent = "";
  }

  function validateAll() {
    clearFormMessages();

    const email = emailEl ? emailEl.value : "";
    const password = passwordEl ? passwordEl.value : "";

    let ok = true;

    if (!validateEmail(email)) {
      setFieldError(emailEl, emailErrorEl, "Enter a valid email address.");
      ok = false;
    } else {
      setFieldError(emailEl, emailErrorEl, "");
    }

    if (!validatePassword(password)) {
      setFieldError(
        passwordEl,
        passwordErrorEl,
        "Password must be at least 8 characters and include a letter and a number."
      );
      ok = false;
    } else {
      setFieldError(passwordEl, passwordErrorEl, "");
    }

    return { ok, email, password };
  }

  if (emailEl) {
    emailEl.addEventListener("input", validateAll);
    emailEl.addEventListener("blur", validateAll);
  }

  if (passwordEl) {
    passwordEl.addEventListener("input", validateAll);
    passwordEl.addEventListener("blur", validateAll);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const { ok, email, password } = validateAll();
    if (!ok) {
      if (formErrorEl) formErrorEl.textContent = "Please fix the errors above.";
      return;
    }

    if (loginBtn) loginBtn.disabled = true;
    try {
      const result = loginUser(email, password);
      if (result && result.ok) {
        if (formSuccessEl) formSuccessEl.textContent = `Logged in as ${email}`;
      } else {
        if (formErrorEl) formErrorEl.textContent = "Login failed.";
      }
    } catch (err) {
      if (formErrorEl) formErrorEl.textContent = "Login failed.";
    } finally {
      if (loginBtn) loginBtn.disabled = false;
    }
  });
}

document.addEventListener("DOMContentLoaded", initLoginForm);
=======
