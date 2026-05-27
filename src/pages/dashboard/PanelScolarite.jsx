import React, { useState } from 'react'
import Badge from '../../components/Badge.jsx'
import { FRAIS_SCOLARITE, formatFcfa, CLASSES } from '../../data/fraisData.js'
import './Panel.css'

export default function PanelScolarite({ students, updatePaiement }) {
  const [openClass, setOpenClass] = useState(null)

  function toggleClass(cls) {
    setOpenClass(prev => prev === cls ? null : cls)
  }

  function handlePaiement(matricule, tranche, current) {
    const next = current === 'En attente' ? 'Payé' : current === 'Payé' ? 'Non payé' : 'En attente'
    updatePaiement(matricule, tranche, next)
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>Suivi des paiements de scolarité</h3>
      </div>

      <div className="scolarite-layout">
        {/* Table paiements */}
        <div style={{ flex: 1, overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Matricule</th>
                <th>Nom &amp; Prénoms</th>
                <th>Classe</th>
                <th>1ère Tranche</th>
                <th>2ème Tranche</th>
                <th>3ème Tranche</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr><td colSpan="6" className="empty-cell">Aucun élève inscrit</td></tr>
              ) : (
                students.map(s => (
                  <tr key={s.matricule}>
                    <td>{s.matricule}</td>
                    <td>{s.prenom} {s.nom}</td>
                    <td>{s.classe}</td>
                    {['tranche1', 'tranche2', 'tranche3'].map(t => (
                      <td key={t}>
                        <button
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                          title="Cliquer pour changer le statut"
                          onClick={() => handlePaiement(s.matricule, t, s.paiements[t])}
                        >
                          <Badge text={s.paiements[t]} />
                        </button>
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Grille des frais par classe */}
        <div className="class-filter">
          <p className="class-filter-title">Frais par Classe</p>
          {CLASSES.map(cls => {
            const frais = FRAIS_SCOLARITE[cls]
            const isOpen = openClass === cls
            return (
              <div key={cls}>
                <button
                  className={`class-btn ${isOpen ? 'class-btn--open' : ''}`}
                  onClick={() => toggleClass(cls)}
                >
                  <span>{cls}</span>
                  <span>{isOpen ? '‹' : '›'}</span>
                </button>
                {isOpen && (
                  <div className="class-details">
                    <div>1ère : {formatFcfa(frais.tranche1)}</div>
                    <div>2ème : {formatFcfa(frais.tranche2)}</div>
                    <div>3ème : {formatFcfa(frais.tranche3)}</div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
