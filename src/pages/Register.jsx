import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageCenter from '../components/PageCenter.jsx'
import FormField from '../components/FormField.jsx'
import Button from '../components/Button.jsx'
import Toast from '../components/Toast.jsx'
import { useToast } from '../hooks/useToast.js'
import { CLASSES } from '../data/fraisData.js'
import './FormPage.css'

const INITIAL = { nom: '', prenom: '', dob: '', classe: '', statut: '', email: '' }

export default function Register() {
  const navigate = useNavigate()
  const { toast, showToast } = useToast()
  const [form, setForm] = useState(INITIAL)

  function update(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmit() {
    const { nom, prenom, dob, classe, statut, email } = form
    if (!nom || !prenom || !dob || !classe || !statut || !email) {
      showToast('Veuillez remplir tous les champs.', 'error')
      return
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      showToast('Adresse email invalide.', 'error')
      return
    }
    // Stocker en session pour la page paiement
    sessionStorage.setItem('pending_student', JSON.stringify(form))
    navigate('/paiement')
  }

  return (
    <div style={{ justifyContent: 'center', display: 'flex', padding: '24px' }}  >
      <div className="form-card card">
        <h2>Formulaire d'inscription</h2>
        <div className="form-fields">
          <FormField label="Nom">
            <input type="text" placeholder="Nom de famille" value={form.nom} onChange={e => update('nom', e.target.value)} />
          </FormField>
          <FormField label="Prénom">
            <input type="text" placeholder="Prénom" value={form.prenom} onChange={e => update('prenom', e.target.value)} />
          </FormField>
          <FormField label="Date de Naissance">
            <input type="date" value={form.dob} onChange={e => update('dob', e.target.value)} />
          </FormField>
          <FormField label="Classe">
            <select value={form.classe} onChange={e => update('classe', e.target.value)}>
              <option value="">Sélectionner</option>
              {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </FormField>
          <FormField label="Statut">
            <select value={form.statut} onChange={e => update('statut', e.target.value)}>
              <option value="">Sélectionner</option>
              <option value="Garçon">Garçon</option>
              <option value="Fille">Fille</option>
            </select>
          </FormField>
          <FormField label="Email Parent">
            <input type="email" placeholder="email@exemple.com" value={form.email} onChange={e => update('email', e.target.value)} />
          </FormField>
        </div>
        <div className="form-footer">
          <Button variant="ghost" onClick={() => navigate('/')}>Retour</Button>
          <Button variant="primary" onClick={handleSubmit}>Payer les frais d'inscription</Button>
        </div>
      </div>
      <Toast toast={toast} />
    </div>
  )
}
