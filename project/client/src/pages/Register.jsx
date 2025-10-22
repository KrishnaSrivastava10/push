import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../store/slices/authSlice'
import api from '../api/axios'
import Swal from 'sweetalert2'

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', username:'', password:'', phone:'', address:'' })
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', form)
      dispatch(setCredentials(data))
      Swal.fire('Success', 'Registered successfully', 'success')
    } catch (err) {
      Swal.fire('Registration failed', err.response?.data?.message || err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>
      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3">
        <input className="border px-3 py-2 rounded" placeholder="Name" name="name" value={form.name} onChange={onChange} />
        <input className="border px-3 py-2 rounded" placeholder="Email" name="email" value={form.email} onChange={onChange} />
        <input className="border px-3 py-2 rounded" placeholder="Username" name="username" value={form.username} onChange={onChange} />
        <input type="password" className="border px-3 py-2 rounded" placeholder="Password" name="password" value={form.password} onChange={onChange} />
        <input className="border px-3 py-2 rounded" placeholder="Phone" name="phone" value={form.phone} onChange={onChange} />
        <input className="border px-3 py-2 rounded" placeholder="Address" name="address" value={form.address} onChange={onChange} />
        <button disabled={loading} className="bg-green-600 text-white py-2 rounded">{loading ? 'Loading...' : 'Create account'}</button>
      </form>
    </div>
  )
}
