import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/main.css";

function Header(){

 const navigate = useNavigate();

 const logout = () => {
  localStorage.removeItem("user");
  navigate("/");
 };

 return(

  <div className="header">

   <div className="logo">
    Diagnostic Center
   </div>

   <input
    className="search-box"
    placeholder="Search tests and health checkups"
   />

   <div>

    <button onClick={()=>navigate("/bookings")}>
      My Bookings
    </button>

    <button onClick={logout}>
      Logout
    </button>

   </div>

  </div>

 );

}

export default Header;