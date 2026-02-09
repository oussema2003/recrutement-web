import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import DashboardRH from './pages/DashboardRH'
import DashboardCandidat from './pages/DashboardCandidat'
import OffresList from './pages/OffresList'
import OffreDetail from './pages/OffreDetail'
import CreateOffre from './pages/CreateOffre'
import MesCandidatures from './pages/MesCandidatures'

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="auth-layout">Chargement...</div>
  if (!user) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function PublicOnly({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="auth-layout">Chargement...</div>
  if (user) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
        <Route path="/register" element={<PublicOnly><Register /></PublicOnly>} />
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/offres" replace />} />
          <Route path="offres" element={<OffresList />} />
          <Route path="offres/:id" element={<OffreDetail />} />
          <Route path="mes-candidatures" element={
            <ProtectedRoute allowedRoles={['CANDIDAT']}><MesCandidatures /></ProtectedRoute>
          } />
          <Route path="dashboard-rh" element={
            <ProtectedRoute allowedRoles={['RH']}><DashboardRH /></ProtectedRoute>
          } />
          <Route path="creer-offre" element={
            <ProtectedRoute allowedRoles={['RH']}><CreateOffre /></ProtectedRoute>
          } />
          <Route path="dashboard-candidat" element={
            <ProtectedRoute allowedRoles={['CANDIDAT']}><DashboardCandidat /></ProtectedRoute>
          } />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
