const registerForm = document.getElementById('register-form');
const errorMessage = document.getElementById('error-message');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (register(username, password)) {
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    } else {
        errorMessage.textContent = 'Username already exists.';
        errorMessage.style.display = 'block';
    }
});
