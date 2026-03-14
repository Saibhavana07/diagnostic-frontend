import { useNavigate } from "react-router-dom";
import "../styles/main.css";

function FloatingMenu() {

const navigate = useNavigate();

return (

<div className="floating-menu">

<button onClick={()=>navigate("/tests")}>
🧪 Lab Services
</button>

<button onClick={()=>navigate("/radiology")}>
🩻 Radiology
</button>

<button onClick={()=>navigate("/find-center")}>
📍 Find Center
</button>

<button onClick={()=>navigate("/my-bookings")}>
📄 Download Report
</button>

<button onClick={()=>navigate("/packages")}>
❤️ Health Packages
</button>

</div>

);

}

export default FloatingMenu;