import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/main.css";

function RadiologyDetails(){

const { name } = useParams();

const radiologyData = {

"mri-scan":{
title:"Magnetic Resonance Imaging (MRI)",
image:"https://www.vijayadiagnostic.com/_next/image?url=https%3A%2F%2Fimages.vijayadiagnostic.com%2Fwebsite%2Fbanner%2Fservices%2Fmri1.webp&w=3840&q=75",
desc:"MRI scan provides high-resolution images of organs and tissues. It helps diagnose brain, spine and joint problems."
},

"x-ray":{
title:"X-Ray",
image:"https://www.vijayadiagnostic.com/_next/image?url=https%3A%2F%2Fimages.vijayadiagnostic.com%2Fwebsite%2Fbanner%2Fservices%2Fx-ray.webp&w=3840&q=75",
desc:"X-ray imaging helps detect fractures, infections and chest problems quickly."
},

"ct-scan":{
title:"CT Scan",
image:"https://www.vijayadiagnostic.com/_next/image?url=https%3A%2F%2Fimages.vijayadiagnostic.com%2Fwebsite%2Fbanner%2Fservices%2Fct-scan.webp&w=3840&q=75",
desc:"CT scan creates detailed cross-sectional images of bones, organs and tissues."
},

"ultrasound":{
title:"Ultrasound",
image:"https://www.vijayadiagnostic.com/_next/image?url=https%3A%2F%2Fimages.vijayadiagnostic.com%2Fwebsite%2Fbanner%2Fservices%2FUltrasound_New.png&w=3840&q=75",
desc:"Ultrasound uses sound waves to produce images of organs and monitor pregnancy."
},

"pet-ct":{
title:"PET CT",
image:"https://www.vijayadiagnostic.com/_next/image?url=https%3A%2F%2Fimages.vijayadiagnostic.com%2Fwebsite%2Fbanner%2Fservices%2Fnuclear-medicine.webp&w=3840&q=75",
desc:"PET CT scan helps detect cancer and evaluate metabolic activity in the body."
},

"mammography":{
title:"Mammography",
image:"https://www.vijayadiagnostic.com/_next/image?url=https%3A%2F%2Fimages.vijayadiagnostic.com%2Fwebsite%2Fbanner%2Fservices%2Fgastroenterology.webp&w=3840&q=75",
desc:"Mammography is used for early detection of breast cancer."
}

};

const service = radiologyData[name];

return(

<>
<Navbar/>

<div className="mri-banner">

<img src={service.image} alt={service.title}/>

<div className="mri-text">

<h1>{service.title}</h1>

<p>{service.desc}</p>

</div>

</div>

<h2 className="center-title">Centres Available in Hyderabad</h2>


<div className="center-grid">

<div className="center-card">

<h3 className="center-name">A S Rao Nagar</h3>

<p className="center-address">
Opp Railway Reservation Counter
</p>

<p className="center-city">Hyderabad</p>

<button
className="direction-btn"
onClick={() =>
window.open("https://www.google.com/maps/search/?api=1&query=A+S+Rao+Nagar+Hyderabad")
}
>
Get Directions
</button>

</div>


<div className="center-card">

<h3 className="center-name">BN Reddy Nagar</h3>

<p className="center-address">
Nagarjuna Sagar Rd
</p>

<p className="center-city">Hyderabad</p>

<button
className="direction-btn"
onClick={() =>
window.open("https://www.google.com/maps/search/?api=1&query=BN+Reddy+Nagar+Hyderabad")
}
>
Get Directions
</button>

</div>


<div className="center-card">

<h3 className="center-name">Dilsukhnagar</h3>

<p className="center-address">
Metro Pillar No A1516
</p>

<p className="center-city">Hyderabad</p>

<button
className="direction-btn"
onClick={() =>
window.open("https://www.google.com/maps/search/?api=1&query=Dilsukhnagar+Hyderabad")
}
>
Get Directions
</button>

</div>


<div className="center-card">

<h3 className="center-name">Film Nagar</h3>

<p className="center-address">
Road No 92
</p>

<p className="center-city">Hyderabad</p>

<button
className="direction-btn"
onClick={() =>
window.open("https://www.google.com/maps/search/?api=1&query=Film+Nagar+Hyderabad")
}
>
Get Directions
</button>

</div>

</div>

</>

)

}

export default RadiologyDetails;