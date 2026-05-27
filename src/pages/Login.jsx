import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageCenter from "../components/PageCenter.jsx";
import FormField from "../components/FormField.jsx";
import Button from "../components/Button.jsx";
import Toast from "../components/Toast.jsx";
import { useToast } from "../hooks/useToast.js";
import "./FormPage.css";

// Credentials admin (prototype) — à remplacer par une vraie auth
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";

export default function Login() {
  const navigate = useNavigate();
  const { toast, showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    if (!email || !password) {
      showToast("Remplissez tous les champs.", "error");
      return;
    }
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      sessionStorage.setItem("auth", "true");
      navigate("/dashboard");
    } else {
      showToast("Identifiants incorrects.", "error");
    }
  }

  return (
    <div style={{ justifyContent: "center", display: "flex", padding: "24px" }}>
      <div className="login-card card">
        <h2>Connexion</h2>
        <div className="form-fields">
          <FormField label="Email">
            <input
              type="email"
              placeholder="admin@ecole.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>
          <FormField label="Mot de Passe">
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </FormField>
        </div>
        <div className="form-footer">
          <Button variant="ghost" onClick={() => navigate("/")}>
            Retour
          </Button>
          <Button variant="primary" onClick={handleLogin}>
            Connexion
          </Button>
        </div>
      </div>
      <Toast toast={toast} />
    </div>
  );
}
