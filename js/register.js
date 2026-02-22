const registerForm = document.getElementById('register-form');
const errorMessage = document.getElementById('error-message');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        errorMessage.textContent = 'Passwords do not match.';
        errorMessage.style.display = 'block';
        return;
    }

    if (register(username, email, password)) {
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    } else {
        errorMessage.textContent = 'Username already exists.';
        errorMessage.style.display = 'block';
    }
});
