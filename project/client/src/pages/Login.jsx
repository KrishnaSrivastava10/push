import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../store/slices/authSlice'
import api from '../api/axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { username, password })
      dispatch(setCredentials(data))
      navigate(from, { replace: true })
    } catch (err) {
      Swal.fire('Login failed', err.response?.data?.message || err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <input className="w-full border px-3 py-2 rounded" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input type="password" className="w-full border px-3 py-2 rounded" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded">{loading ? 'Loading...' : 'Login'}</button>
      </form>
      <div className="mt-4 flex justify-between text-sm">
        <Link to="/register" className="text-blue-600">Register</Link>
        <Link to="/forgot" className="text-blue-600">Forgot Password</Link>
      </div>
    </div>
  )
}
