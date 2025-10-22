import { useEffect, useMemo, useState } from 'react'
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Swal from 'sweetalert2'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { logout } from './store/slices/authSlice'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import BookGas from './pages/BookGas'
import BookingHistory from './pages/BookingHistory'
import HazardMonitor from './pages/HazardMonitor'
import EmergencyContacts from './pages/EmergencyContacts'
import './App.css'

function Navbar() {
  const { t, i18n } = useTranslation()
  const { token } = useSelector(s => s.auth)
  const dispatch = useDispatch()

  return (
    <nav className="bg-gray-900 text-white px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link to="/" className="font-semibold">Gas & Hazard</Link>
        {token && (
          <>
            <Link to="/book" className="hover:text-blue-400">{t('bookGas')}</Link>
            <Link to="/monitor" className="hover:text-blue-400">{t('hazardMonitor')}</Link>
            <Link to="/history" className="hover:text-blue-400">{t('history')}</Link>
            <Link to="/contacts" className="hover:text-blue-400">{t('contacts')}</Link>
          </>
        )}
      </div>
      <div className="flex items-center gap-2">
        <select onChange={e => i18n.changeLanguage(e.target.value)} className="bg-gray-800 px-2 py-1 rounded">
          <option value="en">EN</option>
          <option value="hi">हिंदी</option>
        </select>
        {token ? (
          <button onClick={() => dispatch(logout())} className="bg-red-600 px-3 py-1 rounded">{t('logout')}</button>
        ) : (
          <>
            <Link to="/login" className="px-3 py-1 rounded bg-blue-600">{t('login')}</Link>
            <Link to="/register" className="px-3 py-1 rounded bg-green-600">{t('register')}</Link>
          </>
        )}
      </div>
    </nav>
  )
}

function PrivateRoute({ children }) {
  const token = useSelector(s => s.auth.token)
  const location = useLocation()
  if (!token) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Navbar />
      <div className="p-4 max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/book" element={<PrivateRoute><BookGas /></PrivateRoute>} />
          <Route path="/monitor" element={<PrivateRoute><HazardMonitor /></PrivateRoute>} />
          <Route path="/history" element={<PrivateRoute><BookingHistory /></PrivateRoute>} />
          <Route path="/contacts" element={<PrivateRoute><EmergencyContacts /></PrivateRoute>} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot" element={<ForgotPassword />} />
        </Routes>
      </div>
      <ToastContainer position="top-right" />
    </div>
  )
}
