import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Welcome from "./pages/Welcome.jsx";
import Register from "./pages/Register.jsx";
import Paiement from "./pages/Paiement.jsx";
import Success from "./pages/Success.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/inscription" element={<Register />} />
      <Route path="/paiement" element={<Paiement />} />
      <Route path="/succes" element={<Success />} />
      <Route path="/connexion" element={<Login />} />
      <Route path="/dashboard/*" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
