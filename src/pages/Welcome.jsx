import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import './Welcome.css'

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="welcome-screen">
      <div className="welcome-card card">
        <div className="welcome-header">
          <h1>Gestion Scolaire</h1>
          <p>Plateforme de gestion des frais et de la scolarite</p>
        </div>
        <div className="welcome-actions">
          <Button variant="primary" onClick={() => navigate('/inscription')}>
            Inscrire un élève
          </Button>
          <Button variant="primary" onClick={() => navigate('/connexion')}>
            Accéder au Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}
