import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { candidaturesApi } from '../api/client'

const statutLabel = {
  EN_ATTENTE: 'En attente',
  EN_COURS: 'En cours',
  ACCEPTEE: 'Acceptée',
  REFUSEE: 'Refusée',
}
const statutBadge = {
  EN_ATTENTE: 'badge-default',
  EN_COURS: 'badge-warning',
  ACCEPTEE: 'badge-success',
  REFUSEE: 'badge-danger',
}

export default function MesCandidatures() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    candidaturesApi.listMine()
      .then((data) => setList(Array.isArray(data) ? data : data.results || []))
      .catch((err) => setError(err.message || 'Erreur'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="container"><p>Chargement...</p></div>
  if (error) return <div className="container"><p className="form-error">{error}</p></div>

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Mes candidatures</h1>
        <p>Historique de vos candidatures</p>
      </div>
      {list.length === 0 ? (
        <div className="empty-state">
          <p>Vous n'avez pas encore postulé.</p>
          <Link to="/offres" className="btn btn-primary">Voir les offres</Link>
        </div>
      ) : (
        <div className="card-list">
          {list.map((c) => (
            <div key={c.id} className="card">
              <h3>{c.offre_titre}</h3>
              <div className="card-meta">
                <span className={`badge ${statutBadge[c.statut] || 'badge-default'}`}>
                  {statutLabel[c.statut] || c.statut}
                </span>
                {' • '}
                {new Date(c.date_candidature).toLocaleDateString('fr-FR')}
              </div>
              {c.message && <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>{c.message}</p>}
              <div className="card-actions">
                <Link to={`/offres/${c.offre}`} className="btn btn-secondary">Voir l'offre</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
