// Function to toggle dropdown content
function toggleDropdown() {
    var dropdownContent = document.getElementById("dropdownContent");
    dropdownContent.classList.toggle("show");
}

// Function to filter dropdown items based on input
function filterFunction() {
    var input, filter, ul, li, a, i;
    input = document.getElementById("searchInput");
    filter = input.value.toUpperCase();
    div = document.getElementById("dropdownItems");
    a = div.getElementsByTagName("a");
    
    // Loop through all list items, and hide those who don't match the search query
    for (i = 0; i < a.length; i++) {
        txtValue = a[i].textContent || a[i].innerText;
        if (txtValue.toUpperCase().indexOf(filter) > -1) {
            a[i].style.display = "";
        } else {
            a[i].style.display = "none";
        }
    }
}

// Function to toggle sidebar (assuming you have a sidebar to toggle)
function toggleSidebar() {
    // Add your logic here to show/hide the sidebar
    console.log("Sidebar toggled.");
}

// Example of handling form submission for login form
document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting normally

    // Fetch values from the form
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;

    // Check if entered credentials match the admin credentials
    if (username === 'gg' && password === 'gg') {
        // Simulate successful login (replace with actual server-side authentication)
        // Example redirect:
        console.log('Login successful:', { username: username });
        alert('Login successful! Redirecting to admin dashboard.');
        window.location.href = 'admin-dashboard.html'; // Redirect to admin dashboard
    } else {
        // Handle incorrect credentials
        console.error('Login failed: Invalid credentials');
        alert('Login failed. Please check your credentials.');
    }
});
