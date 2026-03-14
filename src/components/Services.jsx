function Services(){

const services = [
{
title:"MRI Scan",
desc:"MRI scans provide high resolution images for diagnosis."
},
{
title:"X-Ray",
desc:"Fast and non-invasive diagnostic imaging."
},
{
title:"Ultrasound",
desc:"Safe and accurate imaging for internal organs."
},
{
title:"CT Scan",
desc:"Detailed cross sectional imaging technology."
}
]

return(

<section className="services">

<h2>Our Services</h2>

<div className="service-grid">

{services.map((s,index)=>(

<div key={index} className="service-card">

<h3>{s.title}</h3>

<p>{s.desc}</p>

<button>Know More</button>

</div>

))}

</div>

</section>

)

}

export default Services;