import React, { useMemo } from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import './Panel.css'
import { CLASSES, FRAIS_SCOLARITE, formatFcfa } from '../../data/fraisData.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const PIE_OPTIONS = { plugins: { legend: { display: false } }, maintainAspectRatio: true }

export default function PanelStats({ students }) {
  const boys  = students.filter(s => s.statut === 'Garçon').length
  const girls = students.filter(s => s.statut === 'Fille').length

  const payStats = useMemo(() => {
    let paid = 0, pending = 0, unpaid = 0
    students.forEach(s => {
      const vals = Object.values(s.paiements)
      vals.forEach(v => {
        if (v === 'Payé')       paid++
        else if (v === 'En attente') pending++
        else                    unpaid++
      })
    })
    return { paid, pending, unpaid }
  }, [students])

  const genderData = {
    labels: ['Garçon', 'Fille'],
    datasets: [{ data: boys + girls === 0 ? [60, 40] : [boys, girls], backgroundColor: ['#FDE68A', '#EF4444'], borderWidth: 0 }],
  }

  const payData = {
    labels: ['Payé', 'En attente', 'Non payé'],
    datasets: [{ data: [payStats.paid || 1, payStats.pending, payStats.unpaid], backgroundColor: ['#22C55E', '#FDE68A', '#EF4444'], borderWidth: 0 }],
  }

  const total = boys + girls

  return (
    <div className="panel">
      <div className="panel-header"><h3>Statistiques Générales</h3></div>
      <div className="stats-grid">
        {/* Résumé cards */}
        <div className="stat-summary-grid">
          <StatBox label="Total élèves" value={total} color="var(--accent-dark)" />
          <StatBox label="Garçons"      value={boys}  color="#854D0E" />
          <StatBox label="Filles"       value={girls} color="var(--danger)" />
          <StatBox label="Paiements OK" value={payStats.paid} color="var(--success-text)" />
        </div>

        {/* Graphiques */}
        <div className="charts-row">
          <div className="chart-card">
            <h4>Répartition Garçon / Fille</h4>
            <div className="chart-wrap">
              <Pie data={genderData} options={PIE_OPTIONS} />
            </div>
            <div className="chart-legend">
              <LegendDot color="#FDE68A" label={`Garçon (${boys})`} />
              <LegendDot color="#EF4444" label={`Fille (${girls})`} />
            </div>
          </div>

          <div className="chart-card">
            <h4>Statut des Paiements</h4>
            <div className="chart-wrap">
              <Pie data={payData} options={PIE_OPTIONS} />
            </div>
            <div className="chart-legend">
              <LegendDot color="#22C55E" label={`Payé (${payStats.paid})`} />
              <LegendDot color="#FDE68A" label={`En attente (${payStats.pending})`} />
              <LegendDot color="#EF4444" label={`Non payé (${payStats.unpaid})`} />
            </div>
          </div>
        </div>
      </div>
      <div className="panel-header"><h3>Statistiques Par Classe</h3></div>
      {/* Zone pour les statistiques par classe */}
      <div className="class-stats">
        <table className="class-stats-table">
          <thead>
            <tr>
              <th>Classe</th>
              <th>Élèves</th>
              <th>Complètement payés</th>
              <th>Partiels</th>
              <th>Aucun</th>
              <th>Montant Collecté</th>
            </tr>
          </thead>
          <tbody>
            {CLASSES.map(cls => {
              const list = students.filter(s => s.classe === cls)
              const total = list.length
              let fully = 0, partial = 0, none = 0, collected = 0
              const fees = FRAIS_SCOLARITE[cls] || { tranche1: 0, tranche2: 0, tranche3: 0 }

              list.forEach(s => {
                const vals = Object.values(s.paiements || {})
                const paidCount = vals.filter(v => v === 'Payé').length
                if (paidCount === 3) fully++
                else if (paidCount > 0) partial++
                else none++

                // Sum collected amounts by tranche
                if (s.paiements) {
                  if (s.paiements.tranche1 === 'Payé') collected += fees.tranche1
                  if (s.paiements.tranche2 === 'Payé') collected += fees.tranche2
                  if (s.paiements.tranche3 === 'Payé') collected += fees.tranche3
                }
              })

              return (
                <tr key={cls}>
                  <td>{cls}</td>
                  <td>{total}</td>
                  <td>{fully}</td>
                  <td>{partial}</td>
                  <td>{none}</td>
                  <td>{formatFcfa(collected)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function StatBox({ label, value, color }) {
  return (
    <div className="stat-box">
      <p className="stat-box-value" style={{ color }}>{value}</p>
      <p className="stat-box-label">{label}</p>
    </div>
  )
}

function LegendDot({ color, label }) {
  return (
    <div className="legend-item">
      <div className="legend-dot" style={{ background: color }} />
      <span>{label}</span>
    </div>
  )
}
