import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Tests from "./pages/Tests";
import Slots from "./pages/Slots";
import BookTest from "./pages/BookTest";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import UploadReport from "./pages/UploadReport";

function App(){
  return(
    <Router>
      <Navbar/>

      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/tests" element={<Tests/>}/>
        <Route path="/slots" element={<Slots/>}/>
        <Route path="/book-test" element={<BookTest/>}/>
        <Route path="/bookings" element={<MyBookings/>}/>
        <Route path="/admin" element={<AdminDashboard/>}/>
        <Route path="/upload-report" element={<UploadReport/>}/>
      </Routes>

    </Router>
  );
}

export default App;