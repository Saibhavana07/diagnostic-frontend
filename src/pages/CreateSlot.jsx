import { useState } from "react";

function CreateSlot(){

const [date,setDate] = useState("");
const [time,setTime] = useState("");
const [capacity,setCapacity] = useState("");

const handleSubmit = async(e)=>{

e.preventDefault();

const params = new URLSearchParams({
date: date,
time: time,
capacity: capacity
});

const response = await fetch(
`http://localhost:9090/admin/slot?${params}`,
{
method:"POST"
}
);

if(response.ok){
alert("Slot created successfully");
}else{
alert("Error creating slot");
}

};

return(

<div>

<h2>Create Slot</h2>

<form onSubmit={handleSubmit}>

<label>Date</label>
<input type="date"
value={date}
onChange={(e)=>setDate(e.target.value)}
required
/>

<label>Time</label>
<input type="time"
value={time}
onChange={(e)=>setTime(e.target.value)}
required
/>

<label>Capacity</label>
<input type="number"
value={capacity}
onChange={(e)=>setCapacity(e.target.value)}
required
/>

<button type="submit">Create Slot</button>

</form>

</div>

);

}

export default CreateSlot;