import Navbar from "../components/Navbar";
import "../styles/main.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HealthPackages(){

const [category,setCategory] = useState("All");
const navigate = useNavigate();

const packages = [

{
name:"DiagnoCare GENERAL HEALTH CHECK-BASIC",
category:"General",
parameters:11,
price:2500,
oldPrice:3900
},

{
name:"DiagnoCare MASTER HEALTH CHECKUP",
category:"General",
parameters:19,
price:7000,
oldPrice:12280
},

{
name:"DiagnoCare GENERAL HEALTH CHECK-ADVANCED",
category:"Lifestyle",
parameters:16,
price:4000,
oldPrice:7030
},

{
name:"DiagnoCare CARDIAC PROFILE - BASIC",
category:"Lifestyle",
parameters:7,
price:1600,
oldPrice:2770
},
{
name:"DiagnoCare WOMEN WELLNESS PACKAGE",
category:"Women",
parameters:12,
price:3200,
oldPrice:5200
},

{
name:"DiagnoCare MATERNITY CARE PACKAGE",
category:"Women",
parameters:10,
price:2800,
oldPrice:4500
},

{
name:"DiagnoCare FESTIVAL OFFER PACKAGE",
category:"Offers",
parameters:15,
price:1999,
oldPrice:5000
}


];

const filteredPackages =
category === "All"
? packages
: packages.filter(p => p.category === category);

return(

<>
<Navbar/>

<div className="packages-container">

<h2 className="package-title">Our Health Checkups</h2>

{/* Categories */}

<div className="package-categories">

<button onClick={() => setCategory("All")}>All</button>

<button onClick={() => setCategory("General")}>
General Wellness
</button>

<button onClick={() => setCategory("Lifestyle")}>
Lifestyle
</button>

<button onClick={() => setCategory("Women")}>
Women Care
</button>

<button onClick={() => setCategory("Offers")}>
Offers
</button>

</div>

{/* Packages */}

<div className="package-grid">

{filteredPackages.map((pkg,index)=>(

<div key={index} className="package-card">

<h3>{pkg.name}</h3>

<p className="parameters">
Parameters Covered {pkg.parameters}
</p>

<div className="tests">
<b>Tests / Parameters</b>
<p>Radiology Tests</p>
<p>Laboratory Tests</p>
</div>

<div className="price-section">

<span className="old-price">
₹{pkg.oldPrice}
</span>

<span className="new-price">
₹{pkg.price}
</span>

</div>

<button
className="book-btn"
onClick={() => navigate("/book-test", { state: { package: pkg.name } })}
>
Book
</button>

</div>

))}

</div>

</div>

</>

)

}

export default HealthPackages;