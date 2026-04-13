import "./firebase-config.js";
addUser("Anuj Sharma", "Student");



fetch("http://localhost:5000/users")
  .then(res => res.json())
  .then(data => console.log(data));
