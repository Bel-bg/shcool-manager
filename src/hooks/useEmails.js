import { useState, useCallback } from 'react'

const STORAGE_KEY = 'school_emails'

export function useEmails() {
  const [emails, setEmails] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })

  const addEmail = useCallback((entry) => {
    const record = { ...entry, sentAt: new Date().toISOString() }
    setEmails(prev => {
      const next = [record, ...prev]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return { emails, addEmail }
}
