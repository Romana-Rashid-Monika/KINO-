import axios from "axios";

// Signup
axios.post("http://localhost:5000/auth/signup", {
  username: "romana",
  password: "12345"
})
.then(res => console.log(res.data))
.catch(err => console.error(err));

// Login
axios.post("http://localhost:5000/auth/login", {
  username: "romana",
  password: "12345"
})
.then(res => {
  console.log(res.data);
  localStorage.setItem("token", res.data.token); // token save করো
})
.catch(err => console.error(err));
