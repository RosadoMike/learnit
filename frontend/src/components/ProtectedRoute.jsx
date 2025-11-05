import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const token = localStorage.getItem('token')

  if (!token || !user._id) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute

