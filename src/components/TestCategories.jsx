function TestCategories(){

const categories=[
"Diabetes",
"Thyroid",
"Liver",
"Kidney",
"Heart",
"Allergy"
];

return(

<section className="categories">

<h2>Search By Category</h2>

<div className="category-grid">

{categories.map((c,index)=>(
<div key={index} className="category-card">

<div className="circle"></div>
<p>{c}</p>

</div>
))}

</div>

</section>

);

}

export default TestCategories;