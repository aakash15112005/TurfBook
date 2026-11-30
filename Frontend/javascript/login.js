// Store the selected account type
let selectedUserType = "";

// Get both buttons from HTML
const playerButton = document.getElementById('playerbtn');
const ownerButton = document.getElementById('ownerbtn');

// When Player button is clicked
playerButton.addEventListener('click', function() {
    playerButton.classList.add('active');
    ownerButton.classList.remove('active');
    // Set the selected user type to player
    selectedUserType = "player"; 
    console.log("Selected User Type: " + selectedUserType); // For debugging
});

// When Facility Owner button is clicked
ownerButton.addEventListener('click', function() {
    ownerButton.classList.add('active');
    playerButton.classList.remove('active');
    // Set the selected user type to owner
    selectedUserType = "owner"; 
    console.log("Selected User Type: " + selectedUserType); // For debugging
});

// When the login form is submitted
loginform.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the page from refreshing

    // Check if a user type has been selected
    if (selectedUserType === "") {
        alert("Please select a user type before logging in.");
        return;
    }
    // Get email and password entered by the user
    const email = document.getElementById("email").value;
    const password = document.getElementById('password').value;

    // Check email format
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }
    if(password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }
    // Display success message
    alert("Login form validated successfully for " + selectedUserType);
});
