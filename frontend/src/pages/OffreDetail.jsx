import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { offresApi, candidaturesApi } from '../api/client'

export default function OffreDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isRH, isCandidat } = useAuth()
  const [offre, setOffre] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [cvUrl, setCvUrl] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    let cancelled = false
    offresApi.get(id).then((data) => {
      if (!cancelled) setOffre(data)
    }).catch((err) => {
      if (!cancelled) setError(err.message || 'Offre introuvable.')
    }).finally(() => {
      if (!cancelled) setLoading(false)
    })
    return () => { cancelled = true }
  }, [id])

  const handlePostuler = async (e) => {
    e.preventDefault()
    setSubmitError('')
    setSubmitting(true)
    try {
      await candidaturesApi.create({ offre: parseInt(id, 10), message: message, cv_url: cvUrl })
      setMessage('')
      setCvUrl('')
      navigate('/mes-candidatures')
    } catch (err) {
      setSubmitError(err.data?.offre?.[0] || err.data?.message || err.message || 'Erreur.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Supprimer cette offre ?')) return
    try {
      await offresApi.delete(id)
      navigate('/offres')
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <div className="container"><p>Chargement...</p></div>
  if (error || !offre) return <div className="container"><p className="form-error">{error || 'Offre introuvable.'}</p></div>

  const canPostuler = isCandidat && offre.active

  return (
    <div className="container">
      <div className="offer-detail">
        <h1>{offre.titre}</h1>
        <div className="meta">
          {offre.lieu && <span>{offre.lieu}</span>}
          {offre.type_contrat && <span> • {offre.type_contrat}</span>}
          {offre.auteur_email && <span> • {offre.auteur_email}</span>}
        </div>
        <div className="description">{offre.description}</div>
        {isRH && (
          <div className="card-actions" style={{ marginTop: '1rem' }}>
            <Link to="/creer-offre" state={{ edit: offre }} className="btn btn-secondary">
              Modifier l'offre
            </Link>
            <button type="button" className="btn btn-danger" onClick={handleDelete}>
              Supprimer l'offre
            </button>
          </div>
        )}
      </div>
      {canPostuler && (
        <div className="auth-card" style={{ maxWidth: '100%' }}>
          <h2 style={{ marginBottom: '1rem' }}>Postuler à cette offre</h2>
          <form onSubmit={handlePostuler}>
            <div className="form-group">
              <label>Message (optionnel)</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Présentez-vous en quelques mots..." />
            </div>
            <div className="form-group">
              <label>Lien CV (optionnel)</label>
              <input type="url" value={cvUrl} onChange={(e) => setCvUrl(e.target.value)} placeholder="https://..." />
            </div>
            {submitError && <p className="form-error">{submitError}</p>}
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Envoi...' : 'Envoyer ma candidature'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
