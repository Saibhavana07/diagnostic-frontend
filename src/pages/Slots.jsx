import React, { useEffect, useState } from "react";
import API from "../services/api";

function Slots(){

 const [slots,setSlots] = useState([]);

useEffect(()=>{

 API.get("/booking/slots")
 .then(res => setSlots(res.data));

},[]);
{slots.map(slot => (

 <div
  key={slot.id}
  className={`slot ${selectedSlot === slot.id ? "active" : ""} ${!slot.isAvailable ? "disabled" : ""}`}
  onClick={() => {
    if(slot.isAvailable){
      setSelectedSlot(slot.id);
    }
  }}
 >

  {slot.slotTime}
  {!slot.isAvailable && <p>Full</p>}

 </div>

))}

 return(

  <div className="container">

   <h2>Available Slots</h2>

   <div className="slot-grid">

   {slots.map(slot => (

    <div
     key={slot.id}
     className={`slot ${slot.isAvailable ? "available":"full"}`}
    >

     {slot.slotTime}

    </div>

   ))}

   </div>

  </div>

 );
}

export default Slots;