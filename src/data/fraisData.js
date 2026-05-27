export const CLASSES = ['6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale']

export const FRAIS_INSCRIPTION = 5000 // FCFA

export const FRAIS_SCOLARITE = {
  '6ème':      { tranche1: 75000, tranche2: 40000, tranche3: 20000 },
  '5ème':      { tranche1: 78000, tranche2: 42000, tranche3: 22000 },
  '4ème':      { tranche1: 87000, tranche2: 45000, tranche3: 25000 },
  '3ème':      { tranche1: 87000, tranche2: 45000, tranche3: 25000 },
  '2nde':      { tranche1: 95000, tranche2: 50000, tranche3: 28000 },
  '1ère':      { tranche1: 98000, tranche2: 52000, tranche3: 30000 },
  'Terminale': { tranche1: 100000, tranche2: 55000, tranche3: 32000 },
}

export const FRAIS_GENERAUX = [
  { libelle: 'Frais de bibliothèque', montant: 5000 },
  { libelle: 'Frais de sport',        montant: 3000 },
  { libelle: 'Frais de laboratoire',  montant: 4000 },
  { libelle: 'Frais de tenue',        montant: 8000 },
]

export function formatFcfa(amount) {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' F'
}
