import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import "../styles/main.css";

function BookTest() {

  const [tests,setTests] = useState([]);
  const [slots,setSlots] = useState([]);
  const [testId,setTestId] = useState("");
  const [slotId,setSlotId] = useState("");
  const [phone,setPhone] = useState("");

  // get logged-in user email
  const user = JSON.parse(localStorage.getItem("user"));
  const email = user?.email;

  // fetch slots
  useEffect(()=>{

    fetch("http://localhost:9090/booking/slots")
    .then(res=>res.json())
    .then(data=>{
      console.log("SLOTS:",data);
      setSlots(data);
    })
    .catch(err => console.error(err));

  },[]);

  // fetch tests
  useEffect(()=>{

    fetch("http://localhost:9090/tests")
    .then(res=>res.json())
    .then(data=>{
      console.log("TESTS:",data);
      setTests(data);
    })
    .catch(err => console.error(err));

  },[]);

  const handleBooking = async (e) => {

e.preventDefault();

const response = await fetch("http://localhost:9090/booking",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({
  email: email,
  testId: Number(testId),
  slotId: Number(slotId),
  phone: phone
})

});

const data = await response.json();

if(response.status === 200){
alert("Booking successful");
}else{
alert("Booking failed");
}

};

  return (

  <>
  <Navbar/>

  <section className="book-section">

  <h2>Book Diagnostic Test</h2>

  <form className="book-form" onSubmit={handleBooking}>

  <label>Select Test</label>

  <select value={testId} onChange={(e)=>setTestId(e.target.value)} required>

  <option value="">Choose Test</option>

  {tests.map((t)=>(
  <option key={t.id} value={t.id}>
  {t.testName}
  </option>
  ))}

  </select>


  <label>Select Time Slot</label>

  <select value={slotId} onChange={(e)=>setSlotId(e.target.value)} required>

  <option value="">Choose Slot</option>

  {slots.map((s)=>{

const remaining = s.maxCapacity - s.bookedCount;

let status = "";

if(remaining > 5) status = "🟢";
else if(remaining > 0) status = "🟡";
else status = "🔴";

return (
<option 
key={s.id} 
value={s.id}
disabled={!s.isAvailable}
>
{status} {s.slotDate} - {s.slotTime} 
{remaining > 0 ? `(${remaining} seats left)` : "(FULL)"}
</option>
);

})}
  </select>
  <label>Phone Number</label>

<input
type="text"
placeholder="Enter phone number"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
required
/>

  <button type="submit">Confirm Booking</button>

  </form>

  </section>

  </>

  );

}

export default BookTest;