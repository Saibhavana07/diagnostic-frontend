import { Link } from "react-router-dom";
import "../styles/main.css";

function AdminLayout({children}){

return(

<div className="admin-layout">

<div className="admin-sidebar">

<h2>Admin Panel</h2>

<Link to="/admin/dashboard">Dashboard</Link>
<Link to="/admin/create-slot">Create Slot</Link>
<Link to="/admin/bookings">View Bookings</Link>
<Link to="/admin/upload-report">Upload Report</Link>

</div>

<div className="admin-content">

{children}

</div>

</div>

);

}

export default AdminLayout;