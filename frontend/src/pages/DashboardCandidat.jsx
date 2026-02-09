import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { candidaturesApi } from '../api/client'

export default function DashboardCandidat() {
  const { user } = useAuth()
  const [candidatures, setCandidatures] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    candidaturesApi.listMine()
      .then((data) => setCandidatures(Array.isArray(data) ? data : data.results || []))
      .catch(() => setCandidatures([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="container"><p>Chargement...</p></div>

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Mon espace candidat</h1>
        <p>Bienvenue, {user?.first_name || user?.email}</p>
      </div>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3>Résumé</h3>
        <p className="card-meta">{candidatures.length} candidature(s) envoyée(s)</p>
        <div className="card-actions">
          <Link to="/offres" className="btn btn-primary">Voir les offres</Link>
          <Link to="/mes-candidatures" className="btn btn-secondary">Mes candidatures</Link>
        </div>
      </div>
    </div>
  )
}
