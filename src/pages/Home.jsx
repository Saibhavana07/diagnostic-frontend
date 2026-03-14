import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../styles/main.css";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import FloatingMenu from "../components/FloatingMenu";

function Home() {

const [selectedCategory,setSelectedCategory] = useState(null);
const [search,setSearch] = useState("");
const [tests,setTests] = useState([]);
const filtered = tests.filter((t)=>
t.testName.toLowerCase().includes(search.toLowerCase())
);
const navigate = useNavigate();

const handleSearch = () => {

if(search.trim()===""){
alert("Enter test name");
return;
}

navigate(`/tests?search=${search}`);

};
useEffect(()=>{

fetch("http://localhost:9090/tests")
.then(res=>res.json())
.then(data=>setTests(data))
.catch(err=>console.error(err));

},[]);

const categoryInfo = {
diabetes:{
title:"Diabetes Tests",
description:"Tests used to diagnose diabetes and monitor blood sugar levels.",
tests:["HbA1c Test","Fasting Blood Sugar","Random Blood Sugar"]
},
thyroid:{
title:"Thyroid Tests",
description:"Tests that measure thyroid hormone levels.",
tests:["TSH Test","T3 Test","T4 Test"]
},
liver:{
title:"Liver Function Tests",
description:"Tests used to evaluate liver health.",
tests:["SGPT","SGOT","Bilirubin"]
},
heart:{
title:"Heart Tests",
description:"Diagnostic tests used to evaluate heart health.",
tests:["ECG","Troponin Test","Lipid Profile"]
},
kidney:{
title:"Kidney Tests",
description:"Tests used to check kidney function.",
tests:["Creatinine Test","Urea Test","GFR Test"]
},
vitamins:{
title:"Vitamin Tests",
description:"Tests that detect vitamin deficiencies.",
tests:["Vitamin D Test","Vitamin B12 Test"]
},
lungs:{
title:"Lung Tests",
description:"Tests that evaluate lung health.",
tests:["Chest X-Ray","Pulmonary Function Test"]
},
fever:{
title:"Fever Tests",
description:"Tests used to detect infections causing fever.",
tests:["CBC Test","Malaria Test","Dengue Test"]
}
};

return (
<>
<Navbar/>
<FloatingMenu/>
{/* SEARCH + TEST COUNT */}

<section className="search-section">

  <div className="test-count">

    <h2>{tests.length}+ Diagnostic Tests Available</h2>

    <p>Book your test easily with instant confirmation</p>

  </div>

  <div className="search-container">

    <div className="search-box">

      <input
        type="text"
        placeholder="Search for test or health checkup..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>🔍</button>

    </div>

    {search && filtered.length > 0 && (

      <div className="search-suggestions">

        {filtered.map(test => (
          <div
            key={test.id}
            className="suggestion-item"
            onClick={()=>navigate(`/tests?search=${test.testName}`)}
          >
            {test.testName}
          </div>
        ))}

      </div>

    )}

  </div>

</section>
{/* HERO SLIDER */}

<section className="hero-slider">

<Swiper
modules={[Autoplay, Navigation, Pagination]}
spaceBetween={0}
slidesPerView={1}
autoplay={{ delay: 4000 }}
navigation
pagination={{ clickable: true }}
loop={true}
>

<SwiperSlide>
<div className="slide">
<img src="https://www.vijayadiagnostic.com/_next/image?url=https%3A%2F%2Fimages.vijayadiagnostic.com%2Fdashboard%2Fbanners%2F40_years_legacy_dkp.webp&w=3840&q=75" />
<div className="slide-text">
<h1>Advanced MRI Technology</h1>
<p>High precision imaging for accurate diagnosis.</p>
</div>
</div>
</SwiperSlide>
<SwiperSlide>
<div className="slide">
<img src="https://www.vijayadiagnostic.com/_next/image?url=https%3A%2F%2Fimages.vijayadiagnostic.com%2Fdashboard%2Fbanners%2Fbest_3t_mri_dkp.webp&w=3840&q=75" />
<div className="slide-text">
<h1>Advanced MRI Technology</h1>
<p>High precision imaging for accurate diagnosis.</p>
</div>
</div>
</SwiperSlide>
<SwiperSlide>
<div className="slide">
<img src="https://alatkarhospital.com/wp-content/uploads/2024/02/team-medical-personal-wearing-ppe-suit-doing-coronavirus-analysis-modern-laboratory-chemist-researcher-during-global-pandemic-with-covid-19-checking-sample-biochemistry-lab.jpg" />
<div className="slide-text">
<h1>Modern Laboratory Testing</h1>
<p>Advanced equipment ensuring reliable reports.</p>
</div>
</div>
</SwiperSlide>

<SwiperSlide>
<div className="slide">
<img src="https://api.neohospital.com/uploads/categories/image-1716958428914-469332384-MRI.jpg" />
<div className="slide-text">
<h1>Radiology & Imaging</h1>
<p>MRI, CT Scan and Ultrasound with expert doctors.</p>
</div>
</div>
</SwiperSlide>

</Swiper>

</section>

{/* WHY CHOOSE US */}

<section className="why">

<div className="why-grid">

<div>
<h3>🧪 Certified Labs</h3>
<p>Tests performed in accredited laboratories</p>
</div>

<div>
<h3>👨‍⚕️ Expert Doctors</h3>
<p>Reports verified by experienced doctors</p>
</div>

<div>
<h3>⚡ Fast Results</h3>
<p>Get digital reports within 24 hours</p>
</div>

<div>
<h3>💰 Affordable Prices</h3>
<p>High quality diagnostics at low cost</p>
</div>

</div>

</section>

{/* POPULAR TESTS */}

<section className="popular-tests">

<h2>Popular Diagnostic Tests</h2>

</section>
<section>
<div className="tests-grid">

{tests.slice(0,3).map((test)=>(
<div className="test-card" key={test.id}>

<h3>{test.testName}</h3>

<p>Price: ₹{test.price}</p>

<button onClick={()=>navigate("/book-test")}>
Book Test
</button>

</div>
))}

</div>
</section>

{/* SEARCH BY CATEGORY */}

<section className="category-section">

<h2>Search By Category</h2>

<div className="category-grid">

<div className="category-card" onClick={()=>setSelectedCategory("diabetes")}>
<img src="https://cdn-icons-png.flaticon.com/512/2966/2966486.png"/>
<p>Diabetes</p>
</div>

<div className="category-card" onClick={()=>setSelectedCategory("thyroid")}>
<img src="https://cdn-icons-png.flaticon.com/512/2966/2966327.png"/>
<p>Thyroid</p>
</div>

<div className="category-card" onClick={()=>setSelectedCategory("liver")}>
<img src="https://cdn-icons-png.flaticon.com/512/2966/2966487.png"/>
<p>Liver</p>
</div>

<div className="category-card" onClick={()=>setSelectedCategory("heart")}>
<img src="https://cdn-icons-png.flaticon.com/512/2966/2966490.png"/>
<p>Heart</p>
</div>

<div className="category-card" onClick={()=>setSelectedCategory("kidney")}>
<img src="https://cdn-icons-png.flaticon.com/512/2966/2966494.png"/>
<p>Kidney</p>
</div>

<div className="category-card" onClick={()=>setSelectedCategory("vitamins")}>
<img src="https://cdn-icons-png.flaticon.com/512/2966/2966497.png"/>
<p>Vitamins</p>
</div>

<div className="category-card" onClick={()=>setSelectedCategory("lungs")}>
<img src="https://cdn-icons-png.flaticon.com/512/2966/2966500.png"/>
<p>Lungs</p>
</div>

<div className="category-card" onClick={()=>setSelectedCategory("fever")}>
<img src="https://cdn-icons-png.flaticon.com/512/2966/2966504.png"/>
<p>Fever</p>
</div>

</div>

</section>


{/* POPUP MODAL */}

{selectedCategory && (

<div className="category-modal">

  <div className="modal-box">

    <button
      className="modal-close"
      onClick={() => setSelectedCategory(null)}
    >
      ✖
    </button>

    <h2>{categoryInfo[selectedCategory].title}</h2>

    <p>{categoryInfo[selectedCategory].description}</p>

    <h4>Available Tests</h4>

    <ul>
      {categoryInfo[selectedCategory].tests.map((test,index)=>(
        <li key={index}>{test}</li>
      ))}
    </ul>

    <button
      className="modal-book"
      onClick={() => window.location="/book-test"}
    >
      Book Test
    </button>

  </div>

</div>

)}

{/* FOOTER */}

<footer className="footer">

<p>© 2026 Diagnostic Center</p>
<p>Hyderabad, Telangana</p>

</footer>

</>
);
}

export default Home;