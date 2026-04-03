import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [view, setView] = useState('login')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (token) {
      setIsLoggedIn(true)
      fetchProfile()
    }
  }, [token])

  const fetchProfile = async () => {
    try {
      const response = await fetch('http://localhost:3000/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        localStorage.removeItem('token')
        setToken('')
        setIsLoggedIn(false)
      }
    } catch (error) {
      console.error('Profile fetch error', error)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json()
      setMessage(data.message)
      if (response.ok) {
        const newToken = data.token
        localStorage.setItem('token', newToken)
        setToken(newToken)
      }
    } catch (error) {
      setMessage('Error logging in')
    }
    setLoading(false)
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    try {
      const response = await fetch('http://localhost:3000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
      })
      const data = await response.json()
      setMessage(data.message)
    } catch (error) {
      setMessage('Error signing up')
    }
    setLoading(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken('')
    setIsLoggedIn(false)
    setUser(null)
    setEmail('')
    setPassword('')
    setName('')
    setMessage('')
    setView('login')
  }

  if (isLoggedIn) {
    return (
      <div className="dashboard-container">
        <h1>Dashboard</h1>
        {user && (
          <div className="user-info">
            <p>Welcome, {user.name} ({user.email})</p>
            <button onClick={fetchProfile} disabled={loading}>Refresh Profile</button>
          </div>
        )}
        <button onClick={handleLogout}>Logout</button>
      </div>
    )
  }

  return (
    <div className="auth-container">
      <div className="form-toggle">
        <button className={view === 'login' ? 'active' : ''} onClick={() => setView('login')}>Login</button>
        <button className={view === 'signup' ? 'active' : ''} onClick={() => setView('signup')}>Signup</button>
      </div>
      <h1>{view === 'login' ? 'Login' : 'Sign Up'}</h1>
      <form onSubmit={view === 'login' ? handleLogin : handleSignup}>
        {view === 'signup' && (
          <div>
            <label>Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={9}
            />
          </div>
        )}
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : (view === 'login' ? 'Login' : 'Sign Up')}
        </button>
      </form>
      {message && <p className={message.includes('successful') || message.includes('Login') ? 'success' : 'error'}>{message}</p>}
    </div>
  )
}

export default App

