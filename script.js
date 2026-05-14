document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Aap yahan client ke liye login logic likh sakte hain
    alert("Login button clicked! Processing data...");
    
    // Example logic
    const username = document.querySelector('input[type="text"]').value;
    console.log("Attempting login for:", username);
});