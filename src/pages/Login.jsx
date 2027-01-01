import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Button from '../components/common/Button'
import { apiClient, setSession } from '../api/client'

export default function Login({ role = 'Student' }) {
  const [creds, setCreds] = useState({ username: '', password: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handle = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const { token, user } = await apiClient.login(creds.username, creds.password)
      setSession(token, user)
      const r = (user.role || '').toLowerCase()
      if (r === 'admin') navigate('/admin')
      else if (r === 'student') navigate('/student-portal')
      else if (r === 'parent') navigate('/parent-portal')
      else navigate('/')
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-navy-50">
      <Header />
      <section className="max-w-md mx-auto py-20 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 border">
          <h2 className="font-display text-2xl text-navy-800 font-bold mb-2 text-center">{role} Login</h2>
          <p className="text-center text-xs text-gray-500 mb-6">
            Demo: admin/admin123 · student1/student123 · parent1/parent123
          </p>
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-800 text-sm text-center mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handle} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">Username / ID</label>
              <input value={creds.username} onChange={(e) => setCreds({ ...creds, username: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">Password</label>
              <input type="password" value={creds.password} onChange={(e) => setCreds({ ...creds, password: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 outline-none" required />
            </div>
            <Button type="submit" variant="primary" disabled={loading} className="w-full">
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  )
}