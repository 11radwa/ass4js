
let users = JSON.parse(localStorage.getItem("users")) || []
// ---------- Signup ----------
let signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("wrong email ");
      return;
    }

    if (users.some(u => u.email === email)) {
      alert("email already registered");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful");
    window.location.href = "Index.html";
  });
}

// ---------- Login ----------
let loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = users.find(u => u.email === email);

    if (!user) {
      alert("email not found");
      return;
    }

    if (user.password !== password) {
      alert("incorrect password");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "User.html";
  });
}

// ---------- Home / Logout ----------
window.onload = function() {
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));
  let welcome = document.getElementById("welcome");
  if (welcome) {
    if (!currentUser) {
      window.location.href = "Index.html";
    } else {
      welcome.innerText = Welcome ${currentUser.name};
    }
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "Index.html";
}`Welcome ${currentUser.name}`;