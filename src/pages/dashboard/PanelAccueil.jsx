import React from "react";
import "./Panel.css";

export default function PanelAccueil({ students, refresh, resetStudents }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <h3>Liste des Elèves — {students.length} inscrit(s)</h3>
        <div className="header-actions">
          <button className="btn-refresh" onClick={refresh}>
            <svg
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Actualiser
          </button>
          <button className="btn-reset" onClick={resetStudents}>
            Réinitialiser les données
          </button>
        </div>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Matricule</th>
            <th>Nom &amp; Prénom</th>
            <th>Classe</th>
            <th>Statut</th>
            <th>Email Parent</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty-cell">
                Aucun élève inscrit
              </td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.matricule}>
                <td>{s.matricule}</td>
                <td>
                  {s.prenom} {s.nom}
                </td>
                <td>{s.classe}</td>
                <td>{s.statut}</td>
                <td>{s.email}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
