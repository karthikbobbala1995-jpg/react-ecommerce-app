import React, { useState } from 'react'
import {
  useLocation,
  useNavigate
} from 'react-router-dom'

const Login = ({ setIsLoggedIn }) => {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()
  const location = useLocation()

  const redirectPath =
    location.state?.from || '/products'

  const handleLogin = () => {

    // Dummy Credentials
    if (
      username === 'admin'
      &&
      password === '1234'
    ) {

      setIsLoggedIn(true)

      navigate(redirectPath)

    } else {

      alert('Invalid Credentials')

    }
  }

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h2 style={styles.heading}>
          Login
        </h2>

        <input
          type='text'
          placeholder='Enter Username'
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          style={styles.input}
        />

        <input
          type='password'
          placeholder='Enter Password'
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={styles.input}
        />

        <button
          onClick={handleLogin}
          style={styles.button}
        >
          Login
        </button>

        <p style={styles.info}>
          Username: admin
        </p>

        <p style={styles.info}>
          Password: 1234
        </p>

      </div>

    </div>
  )
}

const styles = {

  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#f4f6f9'
  },

  card: {
    width: '350px',
    background: '#fff',
    padding: '2rem',
    borderRadius: '14px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },

  heading: {
    textAlign: 'center'
  },

  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    outline: 'none',
    fontSize: '1rem'
  },

  button: {
    padding: '12px',
    border: 'none',
    borderRadius: '8px',
    background: '#2563eb',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer'
  },

  info: {
    textAlign: 'center',
    color: '#555',
    margin: 0
  }

}

export default Login