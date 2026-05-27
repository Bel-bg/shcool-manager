import { useState, useCallback } from 'react'

const STORAGE_KEY = 'school_students'

function generateMatricule() {
  const ts = Date.now().toString().slice(-6)
  const rand = Math.floor(Math.random() * 100).toString().padStart(2, '0')
  return `MTR${ts}${rand}`
}

export function useStudents() {
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })

  const addStudent = useCallback((data) => {
    const student = {
      ...data,
      matricule: generateMatricule(),
      createdAt: new Date().toISOString(),
      paiements: { tranche1: 'En attente', tranche2: 'En attente', tranche3: 'En attente' },
    }
    setStudents(prev => {
      const next = [...prev, student]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
    return student
  }, [])

  const updatePaiement = useCallback((matricule, tranche, statut) => {
    setStudents(prev => {
      const next = prev.map(s =>
        s.matricule === matricule
          ? { ...s, paiements: { ...s.paiements, [tranche]: statut } }
          : s
      )
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const refresh = useCallback(() => {
    try {
      setStudents(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))
    } catch {
      setStudents([])
    }
  }, [])

  return { students, addStudent, updatePaiement, refresh }
}
