import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Dashboard() {
  const user = useSelector(s => s.auth.user)
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-2">Welcome</h3>
        <p className="text-gray-700">{user?.name}</p>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-2">Gas Booking</h3>
        <p>Book cylinders and track status</p>
        <Link to="/book" className="inline-block mt-2 bg-blue-600 text-white px-3 py-1 rounded">Book Gas</Link>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-2">Hazard Monitor</h3>
        <p>View simulated readings and alerts</p>
        <Link to="/monitor" className="inline-block mt-2 bg-orange-600 text-white px-3 py-1 rounded">Open Monitor</Link>
      </div>
    </div>
  )
}
