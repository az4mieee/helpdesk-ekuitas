import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import Faq from "./Pages/Faq";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import LandingPage from "./Pages/LandingPage";
import AgencyLogin from './Pages/AgencyLogin';
import AgencyRegister from './Pages/AgencyRegister';


import TicketPage from './Pages/TicketPage';

function AppLayout() {
  return (
    <div className="p-0 mt-0">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/agency-login" element={<AgencyLogin />} />
        <Route path="/agency-register" element={<AgencyRegister />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/faq" element={<Faq />} />
        <Route path="/tickets/:id" element={<TicketPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
