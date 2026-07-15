// Get form elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const rememberMe = document.getElementById('rememberMe');
const loginBtn = document.querySelector('.login-btn');

// Toggle Password Visibility
togglePassword.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});

// Email Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Password Validation
function validatePassword(password) {
    return password.length >= 6;
}

// Real-time Email Validation
emailInput.addEventListener('blur', () => {
    if (emailInput.value.trim() === '') {
        emailError.textContent = 'Email is required';
        emailError.classList.add('show');
    } else if (!validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email';
        emailError.classList.add('show');
    } else {
        emailError.textContent = '';
        emailError.classList.remove('show');
    }
});

emailInput.addEventListener('focus', () => {
    emailError.textContent = '';
    emailError.classList.remove('show');
});

// Real-time Password Validation
passwordInput.addEventListener('blur', () => {
    if (passwordInput.value.trim() === '') {
        passwordError.textContent = 'Password is required';
        passwordError.classList.add('show');
    } else if (!validatePassword(passwordInput.value)) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordError.classList.add('show');
    } else {
        passwordError.textContent = '';
        passwordError.classList.remove('show');
    }
});

passwordInput.addEventListener('focus', () => {
    passwordError.textContent = '';
    passwordError.classList.remove('show');
});

// Form Submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous errors
    emailError.textContent = '';
    passwordError.textContent = '';
    emailError.classList.remove('show');
    passwordError.classList.remove('show');

    // Validate
    let isValid = true;

    if (!emailInput.value.trim()) {
        emailError.textContent = 'Email is required';
        emailError.classList.add('show');
        isValid = false;
    } else if (!validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email';
        emailError.classList.add('show');
        isValid = false;
    }

    if (!passwordInput.value.trim()) {
        passwordError.textContent = 'Password is required';
        passwordError.classList.add('show');
        isValid = false;
    } else if (!validatePassword(passwordInput.value)) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordError.classList.add('show');
        isValid = false;
    }

    if (!isValid) return;

    // Show loading state
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;

        // Show success message
        alert(`✅ Login Successful!\n\nEmail: ${emailInput.value}\nRemember Me: ${rememberMe.checked ? 'Yes' : 'No'}`);

        // Save to localStorage if Remember Me is checked
        if (rememberMe.checked) {
            localStorage.setItem('savedEmail', emailInput.value);
        } else {
            localStorage.removeItem('savedEmail');
        }

        // Reset form
        loginForm.reset();
        togglePassword.textContent = '👁️';
        passwordInput.type = 'password';
    }, 2000);
});

// Load saved email on page load
window.addEventListener('load', () => {
    const savedEmail = localStorage.getItem('savedEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
    }
});

// Add smooth focus animations
emailInput.addEventListener('input', () => {
    if (emailInput.value.trim()) {
        emailInput.style.borderColor = '#667eea';
    }
});

passwordInput.addEventListener('input', () => {
    if (passwordInput.value.trim()) {
        passwordInput.style.borderColor = '#667eea';
    }
});

// Social Login Buttons
const socialButtons = document.querySelectorAll('.social-btn');
socialButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const platform = btn.classList[1].split('-')[0].toUpperCase();
        alert(`🔐 ${platform} login feature would be implemented here!`);
    });
});