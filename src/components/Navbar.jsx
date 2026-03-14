import { Link, useNavigate } from "react-router-dom";
import "../styles/main.css";

function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (

    <nav className="navbar">

      <h2 className="logo">DiagnoCare</h2>

      <div className="nav-links">

        <Link to="/home">Home</Link>

        <Link to="/tests">Tests</Link>

        <Link to="/book-test">Book Test</Link>

        <Link to="/my-bookings">My Bookings</Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </nav>

  );
}

export default Navbar;