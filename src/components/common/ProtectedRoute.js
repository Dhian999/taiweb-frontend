// import { Navigate } from "react-router-dom"
// import { useSelector } from "react-redux"

// const ProtectedRoute = ({ children, requiredRole }) => {
//   const { isAuthenticated, user } = useSelector((state) => state.auth)

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />
//   }

//   if (requiredRole && user?.role !== requiredRole) {
//     return <Navigate to="/login" replace />
//   }

//   return children
// }

// export default ProtectedRoute

import { Navigate, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"

const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user, loading } = useSelector((state) => state.auth)
  const location = useLocation()

  // While auth state is loading, don't render anything
  if (loading) {
    return null
  }

  // If not logged in → go to login (and remember where they tried to go)
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // If logged in but role mismatch → send to their correct dashboard
  if (requiredRole && user?.role !== requiredRole) {
    return (
      <Navigate
        to={user?.role === "teacher" ? "/teacher" : "/student"}
        replace
      />
    )
  }

  // Otherwise, allow access
  return children
}

export default ProtectedRoute
