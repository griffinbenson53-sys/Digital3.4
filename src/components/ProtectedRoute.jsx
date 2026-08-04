import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div style={styles.loader}>
        <div style={styles.spinner} />
      </div>
    )
  }

  if (!user) {
    // If trying to access admin routes, redirect to admin login
    const isAdminRoute = location.pathname.startsWith('/admin')
    return <Navigate to={isAdminRoute ? '/admin/login' : '/login'} replace />
  }

  return children
}

const styles = {
  loader: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fff',
  },
  spinner: {
    width: '32px',
    height: '32px',
    border: '2px solid #e0e0e0',
    borderTop: '2px solid #000',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
}
