import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Tests() {

const [tests,setTests] = useState([]);

const location = useLocation();
const navigate = useNavigate();

const params = new URLSearchParams(location.search);
const searchQuery = params.get("search");

/* FETCH TESTS */

useEffect(()=>{

fetch("http://localhost:9090/tests")
.then(res=>res.json())
.then(data=>{
console.log("TESTS:",data);
setTests(data);
})
.catch(err=>console.error(err));

},[]);

return (

<>
<Navbar/>

<section className="tests-page">

<h2>Available Diagnostic Tests</h2>

<div className="tests-grid">

{tests
.filter(test =>
!searchQuery ||
test.testName.toLowerCase().includes(searchQuery.toLowerCase())
)
.map(test => (

<div
key={test.id}
className="test-card"
onClick={()=>navigate(`/test/${test.id}`)}
>

<h3>{test.testName}</h3>
<p>Price: ₹{test.price}</p>

<button>Book Test</button>

</div>

))}

</div>

</section>

</>

);

}

export default Tests;