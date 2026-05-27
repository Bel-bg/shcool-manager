import React from 'react'

const VARIANT_MAP = {
  'Payé':       'success',
  'En attente': 'warning',
  'Non payé':   'danger',
}

export default function Badge({ text }) {
  const variant = VARIANT_MAP[text] || 'warning'
  return <span className={`badge badge-${variant}`}>{text}</span>
}
