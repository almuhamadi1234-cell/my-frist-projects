/**
 * Yemeni Store - Authentication JavaScript
 * Handles login and registration functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
});

/**
 * Handle login form submission
 * @param {Event} e - Form submission event
 */
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('remember').checked;
    
    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Login attempt:', { email, password, rememberMe });
    
    // Simulate API call
    simulateLoginAPI(email, password)
        .then(user => {
            showNotification('Login successful! Redirecting...', 'success');
            
            // Save user data to localStorage
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            }
            
            // Redirect to homepage after successful login
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        })
        .catch(error => {
            showNotification(error.message, 'error');
        });
}

/**
 * Handle signup form submission
 * @param {Event} e - Form submission event
 */
function handleSignup(e) {
    e.preventDefault();
    
    // Get form values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate API call
    simulateSignupAPI(firstName, lastName, email, password)
        .then(user => {
            showNotification('Account created successfully! You can now login.', 'success');
            
            // Redirect to login page
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        })
        .catch(error => {
            showNotification(error.message, 'error');
        });
}

/**
 * Simulate login API call
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise} Promise that resolves with user data or rejects with error
 */
function simulateLoginAPI(email, password) {
    return new Promise((resolve, reject) => {
        // Simulate API delay
        setTimeout(() => {
            // Get users from localStorage or initialize empty array
            const users = JSON.parse(localStorage.getItem('users')) || [];
            
            // Check if user exists
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                resolve({
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email
                });
            } else {
                reject(new Error('Invalid email or password'));
            }
        }, 1000);
    });
}

/**
 * Simulate signup API call
 * @param {string} firstName - User first name
 * @param {string} lastName - User last name
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise} Promise that resolves with user data or rejects with error
 */
function simulateSignupAPI(firstName, lastName, email, password) {
    return new Promise((resolve, reject) => {
        // Simulate API delay
        setTimeout(() => {
            // Get users from localStorage or initialize empty array
            const users = JSON.parse(localStorage.getItem('users')) || [];
            
            // Check if email already exists
            const emailExists = users.some(user => user.email === email);
            
            if (emailExists) {
                reject(new Error('Email already exists'));
                return;
            }
            
            // Create new user
            const newUser = {
                id: Date.now().toString(),
                firstName,
                lastName,
                email,
                password, // In a real app, this would be hashed
                createdAt: new Date().toISOString()
            };
            
            // Add user to array
            users.push(newUser);
            
            // Save to localStorage
            localStorage.setItem('users', JSON.stringify(users));
            
            resolve({
                id: newUser.id,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                email: newUser.email
            });
        }, 1000);
    });
}

/**
 * Check if user is logged in
 * @returns {boolean} True if user is logged in, false otherwise
 */
function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

/**
 * Get current user data
 * @returns {object|null} User object if logged in, null otherwise
 */
function getCurrentUser() {
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
}

/**
 * Log out the current user
 */
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}