import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { user, logout, isRH, isCandidat } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <NavLink to="/offres" className="nav-brand">Recrutement</NavLink>
          <div className="nav-links">
            <NavLink to="/offres">Offres</NavLink>
            {isCandidat && <NavLink to="/mes-candidatures">Mes candidatures</NavLink>}
            {isCandidat && <NavLink to="/dashboard-candidat">Mon espace</NavLink>}
            {isRH && <NavLink to="/dashboard-rh">Dashboard RH</NavLink>}
            {isRH && <NavLink to="/creer-offre">Créer une offre</NavLink>}
            <span className="nav-user">{user?.email}</span>
            <button type="button" className="btn btn-secondary" onClick={handleLogout}>
              Déconnexion
            </button>
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}
