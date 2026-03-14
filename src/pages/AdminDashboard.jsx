import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";

function AdminDashboard(){

const [stats,setStats] = useState({});

useEffect(()=>{

fetch("http://localhost:9090/admin/dashboard")
.then(res=>res.json())
.then(data=>setStats(data));

},[]);

return(

<AdminLayout>

<h2>Admin Dashboard</h2>

<div className="admin-grid">

<div className="admin-card">
<h3>Total Users</h3>
<p>{stats.totalUsers}</p>
</div>

<div className="admin-card">
<h3>Total Tests</h3>
<p>{stats.totalTests}</p>
</div>

<div className="admin-card">
<h3>Total Bookings</h3>
<p>{stats.totalBookings}</p>
</div>

<div className="admin-card">
<h3>Total Slots</h3>
<p>{stats.totalSlots}</p>
</div>

</div>

</AdminLayout>

);

}

export default AdminDashboard;