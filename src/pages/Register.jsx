import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/main.css";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  try {

    const response = await fetch("http://localhost:9090/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
        phone,
        address,
      }),
    });

    const text = await response.text();   // read response as text

    if (response.ok) {

      alert("Registration successful");

      navigate("/login");

    } else {

      alert(text);  // show backend error

    }

  } catch (error) {

    console.error(error);
    alert("Server error");

  }
};

  return (
    <div className="auth-container">

      <div className="auth-overlay">

        <form className="auth-card" onSubmit={handleRegister}>

          <h2>Register</h2>

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e)=>setAddress(e.target.value)}
          />

          <button type="submit">Register</button>

          <p>
            Already have account? <a href="/login">Login</a>
          </p>

        </form>

      </div>

    </div>
  );
}

export default Register;