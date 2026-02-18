// register.js

function register(event) {
    event.preventDefault(); // Prevent form submission
  
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    let role = document.getElementById('role').value;
  
    // Get users from local storage
    let users = JSON.parse(localStorage.getItem('users')) || [];
  
    // Check if user already exists
    let existingUser = users.find(user => user.username === username);
  
    if (existingUser) {
      alert('User already exists. Please login.');
    } else {
      // Add new user
      users.push({ username, password, role });
      localStorage.setItem('users', JSON.stringify(users));
      alert('Registration successful. Please login.');
      window.location.href = 'login.html'; // Redirect to login page after registration
    }
  }
  