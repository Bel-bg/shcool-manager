import emailjs from "@emailjs/browser";
import { formatFcfa } from "../data/fraisData.js";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_INS = import.meta.env.VITE_EMAILJS_TEMPLATE_INSCRIPTION_ID;
const TEMPLATE_NOT = import.meta.env.VITE_EMAILJS_TEMPLATE_NOTIF_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// EmailJS init: try both signatures (some versions expect a single string)
try {
  if (PUBLIC_KEY && typeof emailjs.init === "function") {
    try {
      emailjs.init(PUBLIC_KEY);
    } catch (_) {
      emailjs.init({ publicKey: PUBLIC_KEY });
    }
  }
} catch (e) {
  // ignore init errors; send will include PUBLIC_KEY fallback
}

/**
 * Envoie l'email de confirmation d'inscription à un parent
 */
export async function sendInscriptionEmail(student, amount) {
  const params = {
    to_email: student.email,
    parent_name: student.email || "",
    student_name: `${student.prenom} ${student.nom}`,
    matricule: student.matricule,
    classe: student.classe,
    statut: student.statut,
    date: new Date().toLocaleDateString("fr-FR"),
    amount: typeof amount === "number" ? formatFcfa(amount) : amount || "",
  };
  if (PUBLIC_KEY)
    return emailjs.send(SERVICE_ID, TEMPLATE_INS, params, PUBLIC_KEY);
  return emailjs.send(SERVICE_ID, TEMPLATE_INS, params);
}

/**
 * Envoie un email de notification groupée depuis le dashboard
 */
export async function sendNotificationEmail({ to, subject, message }) {
  const params = { to_email: to, subject, message };
  if (PUBLIC_KEY)
    return emailjs.send(SERVICE_ID, TEMPLATE_NOT, params, PUBLIC_KEY);
  return emailjs.send(SERVICE_ID, TEMPLATE_NOT, params);
}
