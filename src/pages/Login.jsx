import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/main.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    

    try {

      const response = await fetch("http://localhost:9090/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {

        localStorage.setItem("user", JSON.stringify(data));

        alert("Login successful");
        if(data.role === "ADMIN"){
navigate("/admin/dashboard");
}else{
navigate("/home");
}

        navigate("/home");

      } else {

        alert(data.message || "Login failed");

      }

    } catch (error) {

      console.error(error);
      alert("Server error");

    }
  };

  return (
    <div className="auth-container">

      <div className="auth-overlay">

        <form className="auth-card" onSubmit={handleLogin}>

          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

          <p>
            Don't have account? <a href="/register">Register</a>
          </p>

        </form>

      </div>

    </div>
  );
}

export default Login;