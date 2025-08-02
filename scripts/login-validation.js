// Listen for form submission
document.getElementById("login-form").addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form submission to reload the page

    const username = document.getElementById('username').value; // Get the username value
    const password = document.getElementById('password').value; // Get the password value
    const errorElement = document.getElementById('error'); // Get the error element

    // Clear any previous error message
    errorElement.textContent = '';

    // Check if username is a non-empty string
    if (username.trim() === "") {
        errorElement.textContent = "Username must be a non-empty string.";
        return; // Exit the function if username is empty
    }

    // Check if password is alphanumeric (using regex)
    const alphanumericPattern = /^[a-zA-Z0-9]+$/;  // Regular expression to match alphanumeric
    if (!alphanumericPattern.test(password)) {
        errorElement.textContent = "Password must be alphanumeric (letters and numbers).";
        return; // Exit the function if password is not alphanumeric
    }

    // Check if username and password match the correct credentials
    if (username === "sujal" && password === "abc123") { // Example valid username/password pair
        alert('Login successful!');
        // Redirect to index.html (or another page) on success
        window.location.href = "index.html";  // You can change this to your desired page
    } else {
        // Display error message if credentials are incorrect
        errorElement.textContent = 'INVALID CREDENTIALS';
    }
});
