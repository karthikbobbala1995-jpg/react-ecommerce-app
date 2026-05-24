import React, { useEffect } from 'react'
import {
  Navigate,
  Outlet,
  useLocation,
  useNavigate
} from 'react-router-dom'

const ProtectRoute = ({ isLoggedIn }) => {

  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {

    if (!isLoggedIn) {

      alert('Please login first. Redirecting to login page...')

      const timer = setTimeout(() => {

        navigate('/login', {
          state: {
            from: location.pathname
          }
        })

      }, 3000)

      return () => clearTimeout(timer)
    }

  }, [isLoggedIn, navigate, location])

  if (!isLoggedIn) {
    return <h2 style={{ padding: '2rem' }}>
      Redirecting to login...
    </h2>
  }

  return <Outlet />
}

export default ProtectRoute