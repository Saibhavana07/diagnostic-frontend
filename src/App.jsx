import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import BookTest from "./pages/BookTest";
import MyBookings from "./pages/MyBookings";
import TestDetails from "./pages/TestDetails";
import Tests from "./pages/Tests";
import Radiology from "./pages/Radiology";
import RadiologyDetails from "./pages/RadiologyDetails";
import FindCenter from "./pages/FindCenter";
import HealthPackages from "./pages/HealthPackages";
import CreateSlot from "./pages/CreateSlot";
import ViewBookings from "./pages/ViewBookings";
import UploadReport from "./pages/UploadReport";


import AdminDashboard from "./pages/AdminDashboard";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/home" element={<Home />} />
        <Route path="/tests" element={<Tests />} />
        <Route path="/book-test" element={<BookTest />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        {/* FIXED */}
        <Route path="/radiology" element={<Radiology />} />
        <Route path="/radiology/:name" element={<RadiologyDetails />} />
        

        <Route path="/find-center" element={<FindCenter/>}/>
        <Route path="/packages" element={<HealthPackages />} />
        

        <Route path="/test/:id" element={<TestDetails />} />
        
        <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
<Route path="/admin/create-slot" element={<CreateSlot/>}/>
<Route path="/admin/bookings" element={<ViewBookings/>}/>
<Route path="/admin/upload-report" element={<UploadReport/>}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;