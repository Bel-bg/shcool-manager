import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import PageCenter from "../components/PageCenter.jsx";
import FormField from "../components/FormField.jsx";
import Button from "../components/Button.jsx";
import Toast from "../components/Toast.jsx";
import { useToast } from "../hooks/useToast.js";
import { useStudents } from "../hooks/useStudents.js";
import { useEmails } from "../hooks/useEmails.js";
import { sendInscriptionEmail } from "../utils/emailService.js";
import { FRAIS_INSCRIPTION, formatFcfa } from "../data/fraisData.js";
import "./FormPage.css";

export default function Paiement() {
  const navigate = useNavigate();
  const { toast, showToast } = useToast();
  const { addStudent } = useStudents();
  const { addEmail } = useEmails();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(""); // Pour afficher l'état (ex: "Vérifiez votre téléphone...")

  const pollingIntervalRef = useRef(null);

  useEffect(() => {
    const pending = sessionStorage.getItem("pending_student");
    if (!pending) navigate("/inscription");

    // Nettoyage de l'intervalle si l'utilisateur quitte la page brusquement
    return () => {
      if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
    };
  }, [navigate]);

  // Fonction isolée pour finaliser l'inscription après succès du paiement MoMo
  async function finaliserInscription() {
    try {
      setStatusMessage("Paiement validé ! Enregistrement en cours...");
      const pending = JSON.parse(
        sessionStorage.getItem("pending_student") || "{}",
      );
      const student = addStudent({ ...pending, phone });

      // Envoi email de confirmation
      try {
        await sendInscriptionEmail(student, FRAIS_INSCRIPTION);
        addEmail({
          to: student.email,
          subject: "Confirmation d'inscription",
          body: `Inscription de ${student.prenom} ${student.nom} confirmée. Matricule: ${student.matricule}`,
          sentAt: new Date().toISOString(),
          status: "sent",
        });
        showToast("Email de confirmation envoyé.", "success");
      } catch (emailErr) {
        console.warn("Email non envoyé (vérifier config EmailJS):", emailErr);
        addEmail({
          to: student.email,
          subject: "Confirmation d'inscription",
          body: `Tentative d'envoi échouée: ${emailErr?.message || emailErr}`,
          sentAt: new Date().toISOString(),
          status: "failed",
        });
        showToast(
          "Enregistrement effectué, mais l'email n'a pas pu être envoyé.",
          "error",
        );
      }

      sessionStorage.removeItem("pending_student");
      navigate("/succes");
    } catch (err) {
      showToast("Erreur lors de l'enregistrement de l'étudiant.", "error");
      setLoading(false);
      setStatusMessage("");
    }
  }

  async function handleValider() {
    const cleanPhone = phone.trim().replace(/\s+/g, "");

    if (!cleanPhone) {
      showToast("Veuillez saisir votre numéro de téléphone.", "error");
      return;
    }
    if (cleanPhone.length < 8) {
      showToast("Numéro de téléphone invalide.", "error");
      return;
    }

    // Formatage pour l'API MTN Bénin (ex: 0197XXXXXX devient 2290197XXXXXX)
    let formattedPhone = cleanPhone;
    if (cleanPhone.startsWith("01")) {
      formattedPhone = "229" + cleanPhone;
    } else if (cleanPhone.length === 8) {
      formattedPhone = "22901" + cleanPhone; // Sécurité pour l'ancien format à 8 chiffres
    } else if (!cleanPhone.startsWith("229")) {
      formattedPhone = "229" + cleanPhone;
    }

    setLoading(true);
    setStatusMessage("Initialisation du paiement MoMo...");

    try {
      // 1. Déclenchement du Push USSD via ton API Vercel
      const response = await fetch("/api/payer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          telephone: formattedPhone,
          amount: FRAIS_INSCRIPTION.toString(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Impossible d'initier le paiement.");
      }

      // 2. Le push est envoyé ! On attend la validation de l'utilisateur
      const transactionId = data.transactionId;
      setStatusMessage(
        "Un pop-up MTN a été envoyé. Tapez votre code PIN pour valider.",
      );

      // 3. Mise en place du polling (vérification toutes les 3 secondes)
      pollingIntervalRef.current = setInterval(async () => {
        try {
          const statusRes = await fetch(
            `/api/check-status?transactionId=${transactionId}`,
          );
          const statusData = await statusRes.json();

          if (statusData.status === "SUCCESSFUL") {
            clearInterval(pollingIntervalRef.current);
            await finaliserInscription();
          } else if (statusData.status === "FAILED") {
            clearInterval(pollingIntervalRef.current);
            showToast(
              "Le paiement a été refusé ou a échoué sur votre téléphone. ❌",
              "error",
            );
            setLoading(false);
            setStatusMessage("");
          }
          // Si le statut est 'PENDING', on ne fait rien, la boucle continue...
        } catch (statusErr) {
          console.error(
            "Erreur lors de la vérification du statut :",
            statusErr,
          );
        }
      }, 3000);
    } catch (err) {
      showToast(err.message || "Une erreur est survenue, réessayez.", "error");
      setLoading(false);
      setStatusMessage("");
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
              disabled={loading} // On bloque la modification pendant le traitement
            />
          </FormField>
        </div>

        {/* Affichage du message d'attente dynamique */}
        {statusMessage && (
          <div
            className="status-waiting-box"
            style={{
              margin: "15px 0",
              color: "#666",
              fontSize: "14px",
              fontStyle: "italic",
            }}
          >
            {statusMessage}
          </div>
        )}

        <div className="momo-badge">
          <span>Procédé au paiement via Momo</span>
          <img
            src="/public/momo.png"
            width="48"
            height="48"
            alt="Logo Momo"
          />
        </div>
        <div className="form-footer">
          <Button
            variant="ghost"
            onClick={() => navigate("/inscription")}
            disabled={loading}
          >
            Retour
          </Button>
          <Button variant="primary" onClick={handleValider} disabled={loading}>
            {loading ? "En attente de validation..." : "Valider le paiement"}
          </Button>
        </div>
      </div>
      <Toast toast={toast} />
    </div>
  );
}
