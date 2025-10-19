import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ManageReports from "./pages/ManageReports"; // Naya page import karein
import ViewReport from "./pages/ViewReport";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Private / Protected Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/manage-reports" element={<ManageReports />} /> {/* Naya route add karein */}
        <Route path="/report/:id" element={<ViewReport />} />
      </Routes>
    </BrowserRouter>
  );
}