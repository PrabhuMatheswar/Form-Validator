const form = document.getElementById('regForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const genderInputs = document.getElementsByName('gender');
const skillsInputs = document.getElementsByName('skills');

const errors = {
  name: document.getElementById('nameError'),
  phone: document.getElementById('phoneError'),
  email: document.getElementById('emailError'),
  gender: document.getElementById('genderError'),
  skills: document.getElementById('skillsError'),
};
const formMessage = document.getElementById('formMessage');

// helpers
function showError(field, message) {
  errors[field].textContent = message || '';
}
function clearErrors() {
  for (let key in errors) errors[key].textContent = '';
}

// validators
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function isValidPhone(phone) {
  return /^[0-9]{10}$/.test(phone);
}

// realtime validation
nameInput.addEventListener('input', () => {
  if (!nameInput.value.trim()) showError('name', 'Name is required');
  else showError('name', '');
});

phoneInput.addEventListener('input', () => {
  const val = phoneInput.value.trim();
  if (!val) showError('phone', 'Phone number is required');
  else if (!isValidPhone(val)) showError('phone', 'Enter 10 digits only');
  else showError('phone', '');
});

emailInput.addEventListener('input', () => {
  const val = emailInput.value.trim();
  if (!val) showError('email', 'Email is required');
  else if (!isValidEmail(val)) showError('email', 'Enter a valid email');
  else showError('email', '');
});

genderInputs.forEach(g => {
  g.addEventListener('change', () => {
    showError('gender', ''); // selecting any clears error
  });
});

skillsInputs.forEach(s => {
  s.addEventListener('change', () => {
    let anyChecked = Array.from(skillsInputs).some(cb => cb.checked);
    if (anyChecked) showError('skills', '');
  });
});

// final validation on submit
form.addEventListener('submit', e => {
  e.preventDefault();
  clearErrors();
  formMessage.textContent = '';
  let valid = true;

  // name
  if (!nameInput.value.trim()) {
    showError('name', 'Name is required');
    valid = false;
  }

  // phone
  const phoneVal = phoneInput.value.trim();
  if (!phoneVal) {
    showError('phone', 'Phone number is required');
    valid = false;
  } else if (!isValidPhone(phoneVal)) {
    showError('phone', 'Enter 10 digits only');
    valid = false;
  }

  // email
  const emailVal = emailInput.value.trim();
  if (!emailVal) {
    showError('email', 'Email is required');
    valid = false;
  } else if (!isValidEmail(emailVal)) {
    showError('email', 'Enter a valid email');
    valid = false;
  }

  // gender
  let genderSelected = Array.from(genderInputs).some(g => g.checked);
  if (!genderSelected) {
    showError('gender', 'Please select your gender');
    valid = false;
  }

  // skills
  let skillsSelected = Array.from(skillsInputs).some(s => s.checked);
  if (!skillsSelected) {
    showError('skills', 'Select at least one skill');
    valid = false;
  }

  // result
  if (!valid) {
    formMessage.style.color = '#e74c3c';
    formMessage.textContent = 'Please fix the errors above.';
    return;
  }

  formMessage.style.color = '#1717c9ff';
  formMessage.textContent = 'Form submitted successfully 🎉';
  form.reset();
});
