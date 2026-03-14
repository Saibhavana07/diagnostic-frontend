import React from "react";
import { Link } from "react-router-dom";

function BookingSuccess(){

 return(

  <div className="success">

   <h2>Booking Confirmed 🎉</h2>

   <p>Your diagnostic test has been successfully booked.</p>

   <Link to="/bookings">
    <button>View My Bookings</button>
   </Link>

  </div>

 );
}

export default BookingSuccess;