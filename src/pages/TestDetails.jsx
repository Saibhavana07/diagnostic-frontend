import { useParams } from "react-router-dom";
import { useState,useEffect } from "react";
import Navbar from "../components/Navbar";

function TestDetails(){

const {id} = useParams();
const [test,setTest] = useState(null);

useEffect(()=>{

fetch(`http://localhost:9090/tests/${id}`)
.then(res=>res.json())
.then(data=>setTest(data))
.catch(err=>console.error(err));

},[id]);

if(!test) return <p>Loading...</p>;

return(

<>
<Navbar/>

<section className="test-details">

<h2>{test.testName}</h2>

<p>Price: ₹{test.price}</p>

<p>This test helps diagnose health conditions.</p>

<button onClick={()=>window.location="/book-test"}>
Book Now
</button>

</section>

</>

);

}

export default TestDetails;