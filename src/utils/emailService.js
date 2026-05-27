import emailjs from '@emailjs/browser'

const SERVICE_ID   = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_INS = import.meta.env.VITE_EMAILJS_TEMPLATE_INSCRIPTION_ID
const TEMPLATE_NOT = import.meta.env.VITE_EMAILJS_TEMPLATE_NOTIF_ID
const PUBLIC_KEY   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

emailjs.init({ publicKey: PUBLIC_KEY })

/**
 * Envoie l'email de confirmation d'inscription à un parent
 */
export async function sendInscriptionEmail(student) {
  return emailjs.send(SERVICE_ID, TEMPLATE_INS, {
    to_email:  student.email,
    to_name:   `${student.prenom} ${student.nom}`,
    matricule: student.matricule,
    classe:    student.classe,
    statut:    student.statut,
  })
}

/**
 * Envoie un email de notification groupée depuis le dashboard
 */
export async function sendNotificationEmail({ to, subject, message }) {
  return emailjs.send(SERVICE_ID, TEMPLATE_NOT, {
    to_email: to,
    subject,
    message,
  })
}
