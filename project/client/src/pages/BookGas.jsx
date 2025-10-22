import { useEffect, useState } from 'react'
import api from '../api/axios'
import Swal from 'sweetalert2'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

export default function BookGas() {
  const user = useSelector(s => s.auth.user)
  const { t } = useTranslation()
  const [form, setForm] = useState({
    userId: user?.id,
    name: user?.name || '',
    phone: '',
    address: '',
    cylinderType: 'Domestic',
    company: 'HP Gas',
    slot: '09:00-12:00',
    date: new Date().toISOString().slice(0,10),
    quantity: 1,
    location: '',
    paymentMode: 'Cash',
    paymentStatus: 'Pending',
    status: 'Pending'
  })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const [hazardActive, setHazardActive] = useState(false)
  const [hazardType, setHazardType] = useState('None')
  useEffect(() => {
    let mounted = true
    const poll = async () => {
      try {
        const { data } = await api.get('/hazards')
        if (!mounted) return
        const active = data.detectedHazard !== 'None'
        setHazardActive(active)
        setHazardType(data.detectedHazard)
      } catch {}
    }
    poll()
    const id = setInterval(poll, 4000)
    return () => { mounted = false; clearInterval(id) }
  }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (hazardActive) {
      Swal.fire('Hazard Active', `Cannot book during ${hazardType}.`, 'warning')
      return
    }
    try {
      const { data } = await api.post('/bookings', form)
      Swal.fire(t('bookGas'), 'Gas Booked Successfully. Thank you!', 'success')
    } catch (err) {
      Swal.fire('Failed', err.response?.data?.message || err.message, 'error')
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Book Gas</h2>
      {hazardActive && (
        <div className="mb-3 p-3 rounded bg-red-100 text-red-700">
          A hazard is active: <b>{hazardType}</b>. Booking is temporarily disabled.
        </div>
      )}
      <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-3">
        <input className="border px-3 py-2 rounded" name="phone" placeholder="Phone" value={form.phone} onChange={onChange} />
        <input className="border px-3 py-2 rounded" name="address" placeholder="Address" value={form.address} onChange={onChange} />
        <select className="border px-3 py-2 rounded" name="cylinderType" value={form.cylinderType} onChange={onChange}>
          <option>Domestic</option>
          <option>Commercial</option>
        </select>
        <select className="border px-3 py-2 rounded" name="company" value={form.company} onChange={onChange}>
          <option>HP Gas</option>
          <option>Bharat Gas</option>
          <option>Indane Gas</option>
        </select>
        <input className="border px-3 py-2 rounded" name="slot" placeholder="Time Slot" value={form.slot} onChange={onChange} />
        <input type="date" className="border px-3 py-2 rounded" name="date" value={form.date} onChange={onChange} />
        <input type="number" min="1" className="border px-3 py-2 rounded" name="quantity" value={form.quantity} onChange={onChange} />
        <input className="border px-3 py-2 rounded" name="location" placeholder="Location" value={form.location} onChange={onChange} />
        <select className="border px-3 py-2 rounded" name="paymentMode" value={form.paymentMode} onChange={onChange}>
          <option>Cash</option>
          <option>UPI</option>
          <option>Online</option>
        </select>
        <button disabled={hazardActive} className="bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-white py-2 rounded md:col-span-2">Confirm Booking</button>
      </form>
      <p className="text-sm text-green-700 mt-3">Safety Tip: Ensure proper ventilation while handling cylinders.</p>
    </div>
  )
}
