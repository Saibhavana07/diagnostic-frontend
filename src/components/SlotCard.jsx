import React from "react";

function SlotCard({slot}){

 return(
  <div className="slot-card">

   <p>Date: {slot.slotDate}</p>

   <p>Time: {slot.slotTime}</p>

   <button>Book</button>

  </div>
 );
}

export default SlotCard;