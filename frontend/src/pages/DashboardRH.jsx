import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { offresApi, candidatsApi, candidaturesApi } from '../api/client'

export default function DashboardRH() {
  const [offres, setOffres] = useState([])
  const [candidats, setCandidats] = useState([])
  const [candidatures, setCandidatures] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      offresApi.list(),
      candidatsApi.list(),
      candidaturesApi.list(),
    ]).then(([o, c, cand]) => {
      setOffres(Array.isArray(o) ? o : o.results || [])
      setCandidats(Array.isArray(c) ? c : c.results || [])
      setCandidatures(Array.isArray(cand) ? cand : cand.results || [])
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="container"><p>Chargement...</p></div>

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Dashboard RH</h1>
        <p>Vue d'ensemble des offres et des candidats</p>
      </div>
      <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3>Offres d'emploi</h3>
          <p className="card-meta">{offres.length} offre(s) au total</p>
          <Link to="/offres" className="btn btn-primary">Voir les offres</Link>
          <Link to="/creer-offre" className="btn btn-secondary" style={{ marginLeft: '0.5rem' }}>Créer une offre</Link>
        </div>
        <div className="card">
          <h3>Candidats inscrits</h3>
          <p className="card-meta">{candidats.length} candidat(s)</p>
        </div>
      </div>
      <h2 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Liste des candidats</h2>
      {candidats.length === 0 ? (
        <p className="empty-state">Aucun candidat inscrit.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Téléphone</th>
              </tr>
            </thead>
            <tbody>
              {candidats.map((c) => (
                <tr key={c.id}>
                  <td>{c.email}</td>
                  <td>{c.last_name || '—'}</td>
                  <td>{c.first_name || '—'}</td>
                  <td>{c.phone || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h2 style={{ marginTop: '2rem', marginBottom: '1rem', fontSize: '1.2rem' }}>Candidatures récentes</h2>
      {candidatures.length === 0 ? (
        <p className="empty-state">Aucune candidature.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Offre</th>
                <th>Candidat</th>
                <th>Statut</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {candidatures.slice(0, 20).map((c) => (
                <tr key={c.id}>
                  <td><Link to={`/offres/${c.offre}`}>{c.offre_titre}</Link></td>
                  <td>{c.candidat?.email || '—'}</td>
                  <td>{c.statut}</td>
                  <td>{new Date(c.date_candidature).toLocaleDateString('fr-FR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
