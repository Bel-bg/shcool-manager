import { useState, useCallback } from "react";
import defaultStudents from "../data/student.json";

const STORAGE_KEY = "school_students";

function generateMatricule() {
  const ts = Date.now().toString().slice(-6);
  const rand = Math.floor(Math.random() * 100)
    .toString()
    .padStart(2, "0");
  return `MTR${ts}${rand}`;
}

function mergeDefaultAndStored(defaults, stored) {
  const map = new Map();
  defaults.forEach((student) => map.set(student.matricule, student));
  stored.forEach((student) => map.set(student.matricule, student));
  return [...map.values()];
}

export function useStudents() {
  const [students, setStudents] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const merged = mergeDefaultAndStored(defaultStudents, parsed);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          return merged;
        }
      }
      // Si localStorage est vide ou contient un tableau vide, charger les données par défaut
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultStudents));
      return defaultStudents;
    } catch {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultStudents));
      return defaultStudents;
    }
  });

  const addStudent = useCallback((data) => {
    const student = {
      ...data,
      matricule: generateMatricule(),
      createdAt: new Date().toISOString(),
      paiements: {
        tranche1: "En attente",
        tranche2: "En attente",
        tranche3: "En attente",
      },
    };
    setStudents((prev) => {
      const next = [...prev, student];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    return student;
  }, []);

  const updatePaiement = useCallback((matricule, tranche, statut) => {
    setStudents((prev) => {
      const next = prev.map((s) =>
        s.matricule === matricule
          ? { ...s, paiements: { ...s.paiements, [tranche]: statut } }
          : s,
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const refresh = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const merged = mergeDefaultAndStored(defaultStudents, parsed);
          setStudents(merged);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          return;
        }
      }
      setStudents(defaultStudents);
    } catch {
      setStudents(defaultStudents);
    }
  }, []);

  const resetStudents = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultStudents));
    setStudents(defaultStudents);
  }, []);

  return { students, addStudent, updatePaiement, refresh, resetStudents };
}
