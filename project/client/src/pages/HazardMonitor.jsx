import { useEffect, useMemo, useRef, useState } from 'react'
import api from '../api/axios'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Swal from 'sweetalert2'

const buzzerUrl = 'https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg'

function backgroundByHazard(type) {
  if (type === 'Gas Leak') return 'bg-amber-900'
  if (type === 'Smoke') return 'bg-gray-500'
  if (type === 'High Temperature') return 'bg-orange-500'
  return 'bg-green-600'
}

export default function HazardMonitor() {
  const [reading, setReading] = useState(null)
  const [history, setHistory] = useState([])
  const audioRef = useRef(null)

  useEffect(() => {
    const id = setInterval(async () => {
      try {
        const { data } = await api.get('/hazards')
        setReading(data)
        setHistory(h => [data, ...h].slice(0, 20))
        if (data.detectedHazard !== 'None') {
          Swal.fire('Hazard Detected', data.detectedHazard, 'warning')
          if (!audioRef.current) {
            audioRef.current = new Audio(buzzerUrl)
          }
          audioRef.current.play().catch(() => {})
        } else {
          Swal.fire('Safe', 'Environment is safe now', 'success')
        }
      } catch (err) {
        // ignore for demo
      }
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const chartData = useMemo(() => (
    reading ? [
      { name: 'Gas', value: reading.gasLevel },
      { name: 'Smoke', value: reading.smokeLevel },
      { name: 'Temp', value: reading.temperatureLevel },
    ] : []
  ), [reading])

  const bg = backgroundByHazard(reading?.detectedHazard)

  return (
    <div className={`p-4 rounded shadow text-white ${bg}`}>
      <h2 className="text-xl font-semibold mb-4">Hazard Monitor</h2>
      <div className="h-64 bg-white rounded p-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 bg-white text-gray-900 rounded p-3">
        <h3 className="font-semibold mb-2">Recent Readings</h3>
        <div className="grid grid-cols-3 gap-2 text-sm">
          {history.map((h, idx) => (
            <div key={idx} className="border rounded p-2">
              <div>{new Date(h.timestamp).toLocaleTimeString()}</div>
              <div>Gas: {h.gasLevel}</div>
              <div>Smoke: {h.smokeLevel}</div>
              <div>Temp: {h.temperatureLevel}</div>
              <div>Hazard: {h.detectedHazard}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
