import Navbar from "../components/Navbar";
import "../styles/main.css";
import { useNavigate } from "react-router-dom";

function Radiology() {
const navigate = useNavigate();
const services = [

{
title: "MRI Scan",
desc: "MRI provides high-resolution images of internal organs."
},

{
title: "X-Ray",
desc: "X-ray imaging helps detect fractures and chest conditions."
},

{
title: "CT Scan",
desc: "CT scan creates detailed cross-sectional images of the body."
},

{
title: "Ultrasound",
desc: "Ultrasound uses sound waves to view organs and pregnancy."
},

{
title: "PET CT",
desc: "PET CT helps detect cancer and metabolic diseases."
},

{
title: "Mammography",
desc: "Mammography is used for early breast cancer detection."
}

];

return (

<>
<Navbar/>

<div className="radiology-container">

<h1>Radiology Services</h1>

<div className="radiology-grid">

{services.map((service,index)=>(

<div key={index} className="radiology-card">

<h3>{service.title}</h3>

<p>{service.desc}</p>

<button onClick={() => navigate(`/radiology/${service.title.toLowerCase().replace(" ","-")}`)}>
Know More
</button>

</div>

))}

</div>

</div>

</>

);

}

export default Radiology;