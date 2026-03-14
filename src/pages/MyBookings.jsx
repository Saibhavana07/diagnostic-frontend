import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function MyBookings() {

const [bookings,setBookings] = useState([]);

//const email = "[test@gmail.com](mailto:test@gmail.com)";
const email = "test@gmail.com";

useEffect(()=>{

fetch(`http://localhost:9090/booking/my?email=${email}`)
.then(res => res.json())
.then(data => {
console.log("MY BOOKINGS:",data);
setBookings(data);
})
.catch(err => console.error(err));

},[]);

const cancelBooking = async (id) => {

const response = await fetch(
`http://localhost:9090/booking/${id}?email=${email}&reason=cancelled`,
{
method:"DELETE"
});

if(response.ok){
alert("Booking cancelled");

setBookings(bookings.filter(b => b.id !== id));

}else{
alert("Cancel failed");
}

};

return (

<> <Navbar/>

<section className="book-section">

<h2>My Bookings</h2>

<table className="booking-table">

<thead>

<tr>
<th>ID</th>
<th>Test</th>
<th>Slot</th>
<th>Status</th>
<th>Report</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{bookings.map(b => (

<tr key={b.id}>

<td>{b.id}</td>

<td>{b.diagnosticTest.testName}</td>

<td>{b.slot.slotTime}</td>

<td>{b.status}</td>

<td>

{b.reportUrl ? (

<button
className="download-btn"
onClick={() => window.open(`http://localhost:9090/booking/report/${b.id}`)}

>

Download </button>

) : (

<span>No Report</span>

)}

</td>

<td>

{b.status === "CONFIRMED" && (
<button
className="cancel-btn"
onClick={() => cancelBooking(b.id)}

>

Cancel </button>
)}

</td>

</tr>
))}

</tbody>

</table>

</section>

</>

);

}

export default MyBookings;
