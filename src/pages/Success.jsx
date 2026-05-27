import React from 'react'
import { useNavigate } from 'react-router-dom'
import PageCenter from '../components/PageCenter.jsx'
import Button from '../components/Button.jsx'
import './FormPage.css'

export default function Success() {
  const navigate = useNavigate()
  return (
    <div style={{ justifyContent: "center", display: "flex", padding: "24px" }}>
      <div className="success-card card">
        <h2>Inscription reussie !</h2>
        <p>
          Un email de confirmation a ete envoye au parent.<br />
          Le matricule de l'eleve y figure. Rendez-vous dans l'etablissement
          pour finaliser l'inscription.
        </p>
        <Button variant="primary" onClick={() => navigate('/')} style={{ width: '100%', padding: '14px' }}>
          Retour a l'accueil
        </Button>
      </div>
    </div>
  )
}
