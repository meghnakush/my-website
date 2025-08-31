// Search Function
function searchFunction() {
  let query = document.getElementById("searchBox").value;
  if(query) {
    alert("You searched for: " + query);
  } else {
    alert("Please type something to search.");
  }
}

// Login Function
function loginFunction() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if(email === "admin@gmail.com" && password === "12345") {
    alert("Login Successful!");
    return false; // prevent form submit
  } else {
    alert("Invalid Email or Password!");
    return false;
  }
}