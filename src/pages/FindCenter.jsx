import { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/main.css";

function FindCenter() {

const [selectedLetter,setSelectedLetter] = useState("");

const centers = [

{
name:"A S Rao Nagar",
address:"Opp Railway Reservation Counter, A.S.Rao Nagar",
phone:"9240222222",
hours:"07:00 AM - 09:00 PM",
rating:"4.6",
reviews:"12142",
map:"https://www.google.com/maps?q=A+S+Rao+Nagar+Hyderabad"
},

{
name:"Addagutta",
address:"Plot No D4 Ground Floor Addagutta",
phone:"9059893076",
hours:"07:00 AM - 04:00 PM",
rating:"4.8",
reviews:"352",
map:"https://www.google.com/maps?q=Addagutta+Hyderabad"
},

{
name:"Alwal - Surya Nagar",
address:"Old Alwal, Surya Nagar",
phone:"9240222222",
hours:"07:00 AM - 09:00 PM",
rating:"4.8",
reviews:"408",
map:"https://www.google.com/maps?q=Alwal+Hyderabad"
},

{
name:"Dilsukhnagar",
address:"Metro Pillar No A1516, Dilsukhnagar",
phone:"9240222222",
hours:"07:00 AM - 09:00 PM",
rating:"4.7",
reviews:"520",
map:"https://www.google.com/maps?q=Dilsukhnagar+Hyderabad"
}

];

const filteredCenters = centers.filter(center =>
selectedLetter === "" ||
center.name.toUpperCase().startsWith(selectedLetter)
);

return(

<>
<Navbar/>

<div className="find-container">

<h1 className="find-title">
Find Your Nearest Diagnostic Center
</h1>

{/* Search Filters */}

<div className="filter-box">

<select>
<option>Select State</option>
<option>Telangana</option>
<option>Karnataka</option>
<option>Maharashtra</option>
</select>

<select>
<option>Select City</option>
<option>Hyderabad</option>
<option>Chennai</option>
<option>Pune</option>
<option>Khammam</option>
</select>

<select>
<option>Select Area</option>
<option>A S Rao Nagar</option>
<option>Addagutta</option>
<option>Alwal</option>
<option>Dilsukhnagar</option>
</select>

</div>

{/* Alphabet Filter */}

<div className="alphabet">

{"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(letter => (

<span
key={letter}
onClick={()=>setSelectedLetter(letter)}
className={selectedLetter===letter ? "active-letter" : ""}
>
{letter}
</span>

))}

<span
onClick={()=>setSelectedLetter("")}
className="all-letter"
>
ALL
</span>

</div>

{/* Center Cards */}

<div className="center-grid">

{filteredCenters.map((center,index)=>(

<div key={index} className="center-card">

<h3>{center.name}</h3>

<p>{center.address}</p>

<div className="center-info">

<span>📞 {center.phone}</span>
<span>⏰ {center.hours}</span>

</div>

<button
className="direction-btn"
onClick={()=>window.open(center.map)}
>
Get Directions
</button>

<div className="rating">

⭐ {center.rating} ({center.reviews} Reviews)

</div>

</div>

))}

</div>

</div>

</>

);

}

export default FindCenter;