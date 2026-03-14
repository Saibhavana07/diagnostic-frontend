import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Tests from "./pages/Tests";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Slots from "./pages/Slots";
import BookTest from "./pages/BookTest";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import UploadReport from "./pages/UploadReport";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Tests />} />
        <Route path="/tests" element={<Tests />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/slots" element={<Slots />} />
        <Route path="/book-test" element={<BookTest />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/upload-report" element={<UploadReport />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;