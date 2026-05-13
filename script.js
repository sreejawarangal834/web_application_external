 
function validateRegister() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("All fields are required");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return false;
  }
 
  let users = JSON.parse(localStorage.getItem("users")) || [];

   
  if (users.some(user => user.email === email)) {
    alert("Email already registered. Please login.");
    return false;
  }

   
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! Please login.");
  window.location.href = "login.html";

  return false;  
}

 
function validateLogin() {
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    alert("Both email and password are required");
    return false;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid email or password");
    return false;
  }

  
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  alert("Login successful!");
  //window.location.href = "catalog.html";

  return false;  
}

 
 