const USERS_KEY = 'ecommerce_users';
const CURRENT_USER_KEY = 'ecommerce_current_user';

/**
 * Get all registered users from localStorage
 */
function getUsers() {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
}

/**
 * Register a new user
 * @param {string} username 
 * @param {string} password 
 * @returns {boolean} - Success or failure
 */
function register(username, password) {
    const users = getUsers();

    // Check if user already exists
    if (users.find(u => u.username === username)) {
        return false;
    }

    users.push({ username, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
}

/**
 * Login a user
 * @param {string} username 
 * @param {string} password 
 * @returns {boolean} - Success or failure
 */
function login(username, password) {
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ username: user.username }));
        return true;
    }
    return false;
}

/**
 * Logout the current user
 */
function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.reload();
}

/**
 * Get current logged in user
 */
function getCurrentUser() {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
}

/**
 * Check if a user is logged in
 */
function isLoggedIn() {
    return !!getCurrentUser();
}
