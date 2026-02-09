import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { offresApi } from '../api/client'

export default function CreateOffre() {
  const location = useLocation()
  const edit = location.state?.edit
  const navigate = useNavigate()
  const [form, setForm] = useState({
    titre: '',
    description: '',
    lieu: '',
    type_contrat: '',
    active: true,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState({})

  useEffect(() => {
    if (edit) {
      setForm({
        titre: edit.titre || '',
        description: edit.description || '',
        lieu: edit.lieu || '',
        type_contrat: edit.type_contrat || '',
        active: edit.active !== false,
      })
    }
  }, [edit])

  const handleChange = (e) => {
    const { name, value } = e.target
    const v = e.target.type === 'checkbox' ? e.target.checked : value
    setForm((f) => ({ ...f, [name]: v }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError({})
    setLoading(true)
    try {
      if (edit?.id) {
        await offresApi.update(edit.id, form)
        navigate(`/offres/${edit.id}`)
      } else {
        const created = await offresApi.create(form)
        navigate(`/offres/${created.id}`)
      }
    } catch (err) {
      if (err.data && typeof err.data === 'object') {
        const msgs = {}
        for (const [k, v] of Object.entries(err.data)) {
          msgs[k] = Array.isArray(v) ? v[0] : v
        }
        setError(msgs)
      } else {
        setError({ form: err.message })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>{edit ? "Modifier l'offre" : "Créer une offre d'emploi"}</h1>
        <p><Link to="/offres">Retour aux offres</Link></p>
      </div>
      <div className="auth-card" style={{ maxWidth: '100%' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Titre *</label>
            <input name="titre" value={form.titre} onChange={handleChange} required placeholder="Ex: Développeur Full Stack" />
            {error.titre && <p className="form-error">{error.titre}</p>}
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} required placeholder="Décrivez le poste, les missions, le profil recherché..." />
            {error.description && <p className="form-error">{error.description}</p>}
          </div>
          <div className="form-group">
            <label>Lieu</label>
            <input name="lieu" value={form.lieu} onChange={handleChange} placeholder="Ex: Paris, télétravail" />
          </div>
          <div className="form-group">
            <label>Type de contrat</label>
            <select name="type_contrat" value={form.type_contrat} onChange={handleChange}>
              <option value="">—</option>
              <option value="CDI">CDI</option>
              <option value="CDD">CDD</option>
              <option value="Stage">Stage</option>
              <option value="Alternance">Alternance</option>
              <option value="Freelance">Freelance</option>
            </select>
          </div>
          {edit && (
            <div className="form-group">
              <label>
                <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
                {' '}Offre active (visible par les candidats)
              </label>
            </div>
          )}
          {error.form && <p className="form-error">{error.form}</p>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Enregistrement...' : (edit ? 'Enregistrer' : 'Créer l\'offre')}
          </button>
        </form>
      </div>
    </div>
  )
}
