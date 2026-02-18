
function login(event) {
  event.preventDefault(); // Prevent form submission

  let username = document.getElementById('username').value;
  let password = document.getElementById('password').value;

  // Admin credentials
  const adminUsername = 'noahcontrol';
  const adminPassword = 'amanda0907';

  // Check if the entered credentials match the admin credentials
  if (username === adminUsername && password === adminPassword) {
    window.location.href = 'public/admin.html'; // Redirect to admin page
    return;
  }

  // Get users from local storage
  let users = JSON.parse(localStorage.getItem('users')) || [];

  // Check if user exists
  let user = users.find(user => user.username === username && user.password === password);

  if (user) {
    window.location.href = 'front-page-demo.html'; // Redirect to user homepage
  } else {
    document.getElementById('errorMessage').style.display = 'block';
  }
}
