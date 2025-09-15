// ======================
// Custom Form Validation
// ======================
document.getElementById("signup-form").addEventListener("submit", function (event) {
    event.preventDefault(); // stop page refresh
  
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = "";
  
    // Validation rules
    if (username.length < 3) {
      message = "❌ Username must be at least 3 characters.";
    } else if (!email.includes("@") || !email.includes(".")) {
      message = "❌ Please enter a valid email address.";
    } else if (password.length < 6) {
      message = "❌ Password must be at least 6 characters.";
    } else {
      message = "✅ Registration successful!";
    }
  
    document.getElementById("form-message").textContent = message;
  });
  
  // ======================
  // Interactive Feature 1: Background Color Changer
  // ======================
  document.getElementById("color-btn").addEventListener("click", function () {
    let colors = ["#ff6b6b", "#4ecdc4", "#ffe66d", "#1a535c", "#3b5998"];
    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
  });
  
  // ======================
  // Interactive Feature 2: Counter
  // ======================
  let counter = 0;
  
  document.getElementById("increment-btn").addEventListener("click", function () {
    counter++;
    document.getElementById("counter").textContent = counter;
  });
  
  document.getElementById("decrement-btn").addEventListener("click", function () {
    counter--;
    document.getElementById("counter").textContent = counter;
  });
  