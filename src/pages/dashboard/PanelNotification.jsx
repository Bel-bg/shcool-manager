import React, { useState } from 'react'
import Toast from '../../components/Toast.jsx'
import { useToast } from '../../hooks/useToast.js'
import { sendNotificationEmail } from '../../utils/emailService.js'
import './Panel.css'

const SAMPLE_EMAILS = [
  {
    to: 'grossechard@gmail.com',
    subject: "Confirmation d'inscription",
    body: "Félicitations — l'inscription a été effectuée avec succès. Le matricule de votre enfant vous a été transmis.",
    sentAt: '2024-09-01T08:30:00Z',
  },
  {
    to: 'administration@ecole.com',
    subject: 'Cours annulé',
    body: "En raison d'une situation particulière, le cours de 4e de ce soir est annulé. Merci de votre compréhension.",
    sentAt: '2024-09-02T14:00:00Z',
  },
]

export default function PanelNotification({ emails, addEmail }) {
  const { toast, showToast } = useToast()
  const [form, setForm] = useState({ to: 'Tous les Parents', subject: '', body: '' })
  const [sending, setSending] = useState(false)

  const allEmails = [...SAMPLE_EMAILS, ...emails]

  function updateForm(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSend() {
    if (!form.subject.trim() || !form.body.trim()) {
      showToast('Remplissez l\'objet et le contenu.', 'error')
      return
    }
    setSending(true)
    try {
      await sendNotificationEmail({ to: form.to, subject: form.subject, message: form.body })
    } catch {
      console.warn('EmailJS non configuré ou erreur')
    }
    addEmail({ to: form.to, subject: form.subject, body: form.body })
    setForm(prev => ({ ...prev, subject: '', body: '' }))
    showToast('Email envoyé.', 'success')
    setSending(false)
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>Notifications Email</h3>
      </div>
      <div className="notif-layout">
        {/* Historique */}
        <div className="email-list">
          <div className="email-list-header">Historique des Emails ({allEmails.length})</div>
          {allEmails.length === 0 ? (
            <p className="empty-cell">Aucun email envoyé</p>
          ) : (
            allEmails.map((m, i) => (
              <div className="email-item" key={i}>
                <div className="email-item-info">
                  <strong>{m.to}</strong>
                  <span className="email-item-subject">{m.subject}</span>
                  <p>{m.body}</p>
                </div>
                {m.sentAt && <span className="email-item-date">{formatDate(m.sentAt)}</span>}
              </div>
            ))
          )}
        </div>

        {/* Composer */}
        <div className="compose-card">
          <p className="compose-title">Rédiger un Email</p>
          <div className="compose-field">
            <label>À</label>
            <select value={form.to} onChange={e => updateForm('to', e.target.value)}>
              <option>Tous les Parents</option>
              <option>Parents de 6ème</option>
              <option>Parents de 5ème</option>
              <option>Parents de 4ème</option>
              <option>Parents de 3ème</option>
              <option>Administration</option>
            </select>
          </div>
          <div className="compose-field">
            <label>Objet</label>
            <input type="text" placeholder="Objet de l'email" value={form.subject} onChange={e => updateForm('subject', e.target.value)} />
          </div>
          <div className="compose-field">
            <label>Contenu</label>
            <textarea placeholder="Rédigez votre message..." value={form.body} onChange={e => updateForm('body', e.target.value)} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary" onClick={handleSend} disabled={sending}>
              {sending ? 'Envoi...' : 'Envoyer'}
            </button>
          </div>
        </div>
      </div>
      <Toast toast={toast} />
    </div>
  )
}
