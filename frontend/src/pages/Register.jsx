import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authApi } from '../api/client'

export default function Register() {
  const [form, setForm] = useState({
    email: '',
    username: '',
    password: '',
    password_confirm: '',
    role: 'CANDIDAT',
    phone: '',
    first_name: '',
    last_name: '',
  })
  const [error, setError] = useState({})
  const [loading, setLoading] = useState(false)
  const { setAuth } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError({})
    setLoading(true)
    try {
      const data = await authApi.register(form)
      setAuth({
        access: data.tokens.access,
        refresh: data.tokens.refresh,
        user: data.user,
      })
      navigate('/offres')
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
    <div className="auth-layout">
      <div className="auth-card">
        <h1>Inscription</h1>
        <p className="subtitle">Créez un compte candidat ou employeur (RH)</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Rôle</label>
            <select name="role" value={form.role} onChange={handleChange} required>
              <option value="CANDIDAT">Candidat</option>
              <option value="RH">Employeur (RH)</option>
            </select>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
              placeholder="vous@exemple.com"
            />
            {error.email && <p className="form-error">{error.email}</p>}
          </div>
          <div className="form-group">
            <label>Nom d'utilisateur</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              autoComplete="username"
            />
            {error.username && <p className="form-error">{error.username}</p>}
          </div>
          <div className="form-group">
            <label>Prénom</label>
            <input type="text" name="first_name" value={form.first_name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Nom</label>
            <input type="text" name="last_name" value={form.last_name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Téléphone</label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
              autoComplete="new-password"
            />
            {error.password && <p className="form-error">{error.password}</p>}
          </div>
          <div className="form-group">
            <label>Confirmer le mot de passe</label>
            <input
              type="password"
              name="password_confirm"
              value={form.password_confirm}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
            {error.password_confirm && <p className="form-error">{error.password_confirm}</p>}
          </div>
          {error.form && <p className="form-error">{error.form}</p>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Inscription...' : "S'inscrire"}
          </button>
        </form>
        <p className="link-bottom">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  )
}
