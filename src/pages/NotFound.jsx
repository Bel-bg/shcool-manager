import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import "./FormPage.css";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="page-center">
      <div
        className="form-card card"
        style={{ maxWidth: 520, textAlign: "center" }}
      >
        <h2>404 — Page introuvable</h2>
        <p style={{ color: "var(--text-light)", margin: "16px 0 24px" }}>
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Button variant="primary" onClick={() => navigate("/")}>
          Retour à l'accueil
        </Button>
      </div>
    </div>
  );
}
