import { useEffect } from 'react'
import api from '../api/axios'
import { useDispatch, useSelector } from 'react-redux'
import { setBookings, setLoading } from '../store/slices/bookingSlice'
import Swal from 'sweetalert2'

export default function BookingHistory() {
  const dispatch = useDispatch()
  const { list, loading } = useSelector(s => s.bookings)
  const userId = useSelector(s => s.auth.user?.id)

  useEffect(() => {
    const load = async () => {
      dispatch(setLoading(true))
      try {
        const { data } = await api.get(`/bookings/${userId}`)
        dispatch(setBookings(data))
      } finally { dispatch(setLoading(false)) }
    }
    if (userId) load()
  }, [userId, dispatch])

  const cancelBooking = async (id) => {
    try {
      await api.patch(`/bookings/${id}`, { status: 'Cancelled' })
      const { data } = await api.get(`/bookings/${userId}`)
      dispatch(setBookings(data))
      Swal.fire('Cancelled', 'Booking has been cancelled', 'success')
    } catch (err) {
      Swal.fire('Failed', err.response?.data?.message || err.message, 'error')
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Booking History</h2>
      {loading ? 'Loading...' : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">ID</th>
                <th className="p-2 text-left">Company</th>
                <th className="p-2 text-left">Qty</th>
                <th className="p-2 text-left">Date</th>
                <th className="p-2 text-left">Status</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map(b => (
                <tr key={b._id} className="border-b">
                  <td className="p-2">{b.bookingId}</td>
                  <td className="p-2">{b.company}</td>
                  <td className="p-2">{b.quantity}</td>
                  <td className="p-2">{new Date(b.date).toLocaleDateString()}</td>
                  <td className="p-2">{b.status}</td>
                  <td className="p-2">
                    {b.status === 'Pending' && (
                      <button onClick={() => cancelBooking(b._id)} className="bg-red-600 text-white px-2 py-1 rounded text-xs">Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
