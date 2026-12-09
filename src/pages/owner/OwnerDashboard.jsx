import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Building2,
  CalendarDays,
  CarFront,
  Plus,
  ArrowRight,
  RefreshCw,
} from 'lucide-react'
import { getMyParkingAreas } from '../../services/parkingService'
import { getOwnerBookings } from '../../services/bookingService'

function OwnerDashboard() {
  const navigate = useNavigate()

  const [parkingAreas, setParkingAreas] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadDashboard() {
    try {
      setLoading(true)
      setError('')

      const [areasData, bookingsData] = await Promise.all([
        getMyParkingAreas(),
        getOwnerBookings(),
      ])

      setParkingAreas(Array.isArray(areasData) ? areasData : [])
      setBookings(Array.isArray(bookingsData) ? bookingsData : [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load dashboard statistics.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const totalSlots = parkingAreas.reduce(
    (total, area) => total + (Number(area.totalSlots) || 0),
    0
  )

  const stats = [
    {
      label: 'Parking Areas',
      value: parkingAreas.length,
      icon: Building2,
    },
    {
      label: 'Total Slots',
      value: totalSlots,
      icon: CarFront,
    },
    {
      label: 'Total Bookings',
      value: bookings.length,
      icon: CalendarDays,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              SmartPark Owner
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Owner Dashboard
            </h1>
            <p className="mt-2 text-slate-600">
              Manage your parking areas, slots, and customer bookings.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={loadDashboard}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw size={18} />
              Refresh
            </button>

            <button
              onClick={() => navigate('/owner/parking-areas/new')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={20} />
              Add Parking Area
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
          >
            <p>{error}</p>
            <button
              onClick={loadDashboard}
              className="mt-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {label}
                </p>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Icon size={22} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-slate-900">
                {loading ? '—' : value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Quick Actions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Choose what you want to manage.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <button
              onClick={() => navigate('/owner/parking-areas')}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-5 text-left transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div>
                <h3 className="font-semibold text-slate-900">
                  My Parking Areas
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  View and manage your listed locations.
                </p>
              </div>
              <ArrowRight size={20} className="shrink-0 text-slate-400" />
            </button>

            <button
              onClick={() => navigate('/owner/bookings')}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-5 text-left transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div>
                <h3 className="font-semibold text-slate-900">
                  Customer Bookings
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Review bookings for your parking areas.
                </p>
              </div>
              <ArrowRight size={20} className="shrink-0 text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OwnerDashboard
