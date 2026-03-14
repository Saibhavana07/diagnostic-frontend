import { useEffect, useState } from "react";

function ViewBookings(){

const [bookings,setBookings] = useState([]);

useEffect(()=>{

fetch("http://localhost:9090/admin/bookings")
.then(res=>res.json())
.then(data=>setBookings(data));

},[]);

return(

<div>

<h2>All Bookings</h2>

<table border="1">

<thead>
<tr>
<th>Patient</th>
<th>Test</th>
<th>Date</th>
<th>Time</th>
<th>Status</th>
</tr>
</thead>

<tbody>

{bookings.map((b)=>(
<tr key={b.id}>
<td>{b.patient?.name}</td>
<td>{b.diagnosticTest?.testName}</td>
<td>{b.slot?.slotDate}</td>
<td>{b.slot?.slotTime}</td>
<td>{b.status}</td>
</tr>
))}

</tbody>

</table>

</div>

);

}

export default ViewBookings;