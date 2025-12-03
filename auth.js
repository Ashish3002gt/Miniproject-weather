// Debug function to check localStorage
function debugAuth() {
  console.log("Current users:", JSON.parse(localStorage.getItem("users")) || []);
  console.log("Current user:", localStorage.getItem("currentUser"));
}

// Handle Login
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    console.log("Login form submitted");

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    console.log("Login attempt:", username, password);

    if (username === "" || password === "") {
      alert("Please fill in all fields");
      return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    console.log("Available users:", users);
    
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", username);
      console.log("Login successful for:", username);
      alert("Login successful!");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 500);
    } else {
      console.log("Login failed for:", username);
      alert("Invalid username or password");
    }
  });
}

// Handle Signup
if (document.getElementById("signupForm")) {
  document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();
    console.log("Signup form submitted");

    const username = document.getElementById("newUsername").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("newPassword").value.trim();

    console.log("Signup attempt:", username, email, password);

    if (username === "" || email === "" || password === "") {
      alert("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];
    console.log("Existing users before signup:", users);

    // Check if username already exists
    if (users.find((u) => u.username === username)) {
      alert("Username already exists");
      return;
    }

    // Add new user
    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    
    console.log("New user added:", newUser);
    console.log("Updated users:", users);

    // Automatically log in the user
    localStorage.setItem("currentUser", username);
    console.log("Auto-login set for:", username);
    
    alert("Account created successfully! Redirecting...");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  });
}

// Add debug on page load
debugAuth();
