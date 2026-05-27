import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageCenter from "../components/PageCenter.jsx";
import FormField from "../components/FormField.jsx";
import Button from "../components/Button.jsx";
import Toast from "../components/Toast.jsx";
import { useToast } from "../hooks/useToast.js";
import { useStudents } from "../hooks/useStudents.js";
import { sendInscriptionEmail } from "../utils/emailService.js";
import { FRAIS_INSCRIPTION, formatFcfa } from "../data/fraisData.js";
import "./FormPage.css";

export default function Paiement() {
  const navigate = useNavigate();
  const { toast, showToast } = useToast();
  const { addStudent } = useStudents();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const pending = sessionStorage.getItem("pending_student");
    if (!pending) navigate("/inscription");
  }, [navigate]);

  async function handleValider() {
    if (!phone.trim()) {
      showToast("Veuillez saisir votre numéro de téléphone.", "error");
      return;
    }
    if (phone.trim().length < 8) {
      showToast("Numéro de téléphone invalide.", "error");
      return;
    }

    setLoading(true);
    try {
      const pending = JSON.parse(
        sessionStorage.getItem("pending_student") || "{}",
      );
      const student = addStudent({ ...pending, phone });

      // Envoi email de confirmation
      try {
        await sendInscriptionEmail(student);
      } catch (emailErr) {
        console.warn("Email non envoyé (vérifier config EmailJS):", emailErr);
      }

      sessionStorage.removeItem("pending_student");
      navigate("/succes");
    } catch (err) {
      showToast("Une erreur est survenue, réessayez.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ justifyContent: "center", display: "flex", padding: "24px" }}>
      <div className="form-card card">
        <h2>Paiement Momo</h2>
        <p className="momo-amount">
          Frais d'inscription : <strong>{formatFcfa(FRAIS_INSCRIPTION)}</strong>
        </p>
        <div className="form-fields">
          <FormField label="N° de Téléphone">
            <input
              type="tel"
              placeholder="Ex: 01XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </FormField>
        </div>
        <div className="momo-badge">
          <span>Procédé au paiement via Momo</span>
            <img src="../assets/momo.png" width="48" height="48" alt="Logo Momo"/>
        </div>
        <div className="form-footer">
          <Button variant="ghost" onClick={() => navigate("/inscription")}>
            Retour
          </Button>
          <Button variant="primary" onClick={handleValider} disabled={loading}>
            {loading ? "Traitement..." : "Valider le paiement"}
          </Button>
        </div>
      </div>
      <Toast toast={toast} />
    </div>
  );
}
