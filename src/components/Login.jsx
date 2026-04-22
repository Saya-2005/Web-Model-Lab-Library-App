import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.scss";
function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:5000/api/users/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (data.message === "Login Success") {
      navigate("/books"); // go to books
    } else {
      alert(data.message);
    }
  };

  return (
  <div className="auth-container">
    <div className="auth-card">
      <h2>Login</h2>

      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} />

      <button onClick={handleSubmit}>Login</button>

      <p>
        New user?{" "}
        <span onClick={() => navigate("/")}>
          Register
        </span>
      </p>
    </div>
  </div>
);
}

export default Login;