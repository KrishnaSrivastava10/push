import { useEffect, useState } from 'react'
import api from '../api/axios'
import Swal from 'sweetalert2'

export default function EmergencyContacts() {
  const [form, setForm] = useState({ fireDept: '', gasAgency: '', ambulance: '' })

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/contacts')
        if (data) setForm(data)
      } catch {}
    })()
  }, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/contacts', form)
      Swal.fire('Saved', 'Contacts updated', 'success')
    } catch (err) {
      Swal.fire('Failed', err.response?.data?.message || err.message, 'error')
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Emergency Contacts</h2>
      <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-3">
        <input className="border px-3 py-2 rounded" name="fireDept" placeholder="Fire Dept" value={form.fireDept} onChange={onChange} />
        <input className="border px-3 py-2 rounded" name="gasAgency" placeholder="Gas Agency" value={form.gasAgency} onChange={onChange} />
        <input className="border px-3 py-2 rounded" name="ambulance" placeholder="Ambulance" value={form.ambulance} onChange={onChange} />
        <button className="bg-blue-600 text-white py-2 rounded md:col-span-2">Save</button>
      </form>
    </div>
  )
}
