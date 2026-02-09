import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { offresApi } from '../api/client'

export default function OffresList() {
  const [offres, setOffres] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { isRH } = useAuth()

  useEffect(() => {
    const fetchOffres = async () => {
      try {
        const data = isRH ? await offresApi.list() : await offresApi.listActives()
        setOffres(Array.isArray(data) ? data : data.results || [])
      } catch (err) {
        setError(err.message || 'Erreur lors du chargement.')
      } finally {
        setLoading(false)
      }
    }
    fetchOffres()
  }, [isRH])

  if (loading) return <div className="container"><p>Chargement des offres...</p></div>
  if (error) return <div className="container"><p className="form-error">{error}</p></div>

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Offres d'emploi</h1>
        <p>{isRH ? 'Toutes les offres (actives et inactives)' : 'Offres actuellement disponibles'}</p>
      </div>
      {offres.length === 0 ? (
        <div className="empty-state">
          <p>Aucune offre pour le moment.</p>
          {isRH && <Link to="/creer-offre" className="btn btn-primary">Créer une offre</Link>}
        </div>
      ) : (
        <div className="card-list">
          {offres.map((o) => (
            <div key={o.id} className="card">
              <h3>{o.titre}</h3>
              <div className="card-meta">
                {o.lieu && <span>{o.lieu}</span>}
                {o.type_contrat && <span> • {o.type_contrat}</span>}
                {o.nb_candidatures != null && <span> • {o.nb_candidatures} candidature(s)</span>}
                {isRH && !o.active && <span> • <span className="badge badge-default">Inactive</span></span>}
              </div>
              <div className="card-actions">
                <Link to={`/offres/${o.id}`} className="btn btn-primary">Voir</Link>
                {isRH && (
                  <Link to={`/offres/${o.id}`} className="btn btn-secondary">Modifier</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
