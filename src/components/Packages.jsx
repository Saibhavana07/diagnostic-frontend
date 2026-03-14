function Packages(){

const packages=[

{
name:"General Health Check",
price:2500,
oldPrice:3900
},

{
name:"Master Health Check",
price:7000,
oldPrice:12280
},

{
name:"Cardiac Profile",
price:1600,
oldPrice:2770
}

]

return(

<section className="packages">

<h2>Health Checkup Packages</h2>

<div className="package-grid">

{packages.map((p,index)=>(

<div key={index} className="package-card">

<h3>{p.name}</h3>

<p className="old">₹{p.oldPrice}</p>

<p className="new">₹{p.price}</p>

<button>Book</button>

</div>

))}

</div>

</section>

)

}

export default Packages;