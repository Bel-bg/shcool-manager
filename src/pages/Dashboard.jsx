import React, { useEffect } from 'react'
import { useNavigate, Routes, Route, NavLink } from 'react-router-dom'
import { useStudents } from '../hooks/useStudents.js'
import { useEmails } from '../hooks/useEmails.js'
import PanelAccueil from './dashboard/PanelAccueil.jsx'
import PanelScolarite from './dashboard/PanelScolarite.jsx'
import PanelNotification from './dashboard/PanelNotification.jsx'
import PanelStats from './dashboard/PanelStats.jsx'
import PanelRemboursement from './dashboard/PanelRemboursement.jsx'
import './Dashboard.css'

const NAV_ITEMS = [
  { to: '', label: 'Accueil',        icon: IconHome },
  { to: 'scolarite', label: 'Paiement',    icon: IconMoney },
  { to: 'notification', label: 'Notification', icon: IconBell },
  { to: 'statistiques', label: 'Statistique',  icon: IconChart },
  { to: 'remboursement', label: 'Remboursement', icon: IconReturn },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const studentsCtx = useStudents()
  const emailsCtx   = useEmails()

  useEffect(() => {
    if (!sessionStorage.getItem('auth')) navigate('/connexion')
  }, [navigate])

  function handleLogout() {
    sessionStorage.removeItem('auth')
    navigate('/')
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">GS</div>
          <span className="sidebar-title">Gestion Scolaire</span>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to === '' ? '/dashboard' : `/dashboard/${item.to}`}
              end={item.to === ''}
              className={({ isActive }) => `nav-item ${isActive ? 'nav-item--active' : ''}`}
            >
              <item.icon />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item nav-item--danger" onClick={handleLogout}>
            <IconLogout />
            Déconnexion
          </button>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-header">
          <h1>Tableau de Bord</h1>
        </header>
        <div className="dashboard-body">
          <Routes>
            <Route index element={<PanelAccueil {...studentsCtx} />} />
            <Route path="scolarite"     element={<PanelScolarite {...studentsCtx} />} />
            <Route path="notification"  element={<PanelNotification {...studentsCtx} {...emailsCtx} />} />
            <Route path="statistiques"  element={<PanelStats students={studentsCtx.students} />} />
            <Route path="remboursement" element={<PanelRemboursement />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

// ── Icons SVG inline ──────────────────────────────
function IconHome()   { return <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg> }
function IconMoney()  { return <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> }
function IconBell()   { return <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg> }
function IconChart()  { return <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/></svg> }
function IconReturn() { return <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/></svg> }
function IconLogout() { return <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg> }
