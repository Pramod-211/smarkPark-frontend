import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CalendarDays, RefreshCw, MapPin, CarFront } from 'lucide-react'
import { getOwnerBookings } from '../../services/bookingService'

const statusStyles = {
  PENDING_PAYMENT: 'bg-amber-50 text-amber-700',
  CONFIRMED: 'bg-green-50 text-green-700',
  CANCELLED: 'bg-red-50 text-red-700',
  EXPIRED: 'bg-slate-100 text-slate-600',
  COMPLETED: 'bg-blue-50 text-blue-700',
}

function formatDateTime(value) {
  if (!value) return '—'

  return new Date(value).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function OwnerBookings() {
  const navigate = useNavigate()

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadBookings() {
    try {
      setLoading(true)
      setError('')

      const data = await getOwnerBookings()
      setBookings(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load bookings for your parking areas.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBookings()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate('/owner/dashboard')}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Customer Bookings
            </h1>
            <p className="mt-2 text-slate-600">
              View bookings for your parking areas.
            </p>
          </div>

          <button
            onClick={loadBookings}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {!loading && !error && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total bookings</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">
              {bookings.length}
            </p>
          </div>
        )}

        {loading ? (
          <p className="py-20 text-center text-slate-500">
            Loading customer bookings...
          </p>
        ) : error ? (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5">
            <p className="text-red-700">{error}</p>
            <button
              onClick={loadBookings}
              className="mt-3 font-semibold text-red-700 underline"
            >
              Try again
            </button>
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <CalendarDays className="mx-auto text-slate-400" size={44} />
            <h2 className="mt-4 text-xl font-semibold text-slate-900">
              No bookings yet
            </h2>
            <p className="mt-2 text-slate-600">
              Bookings for your parking areas will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {bookings.map((booking) => (
              <article
                key={booking.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-500">Booking reference</p>
                    <h2 className="mt-1 font-bold text-slate-900">
                      {booking.bookingReference || `#${booking.id}`}
                    </h2>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[booking.status] ||
                      'bg-slate-100 text-slate-700'
                      }`}
                  >
                    {(booking.status || 'UNKNOWN').replaceAll('_', ' ')}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex gap-3">
                    <MapPin size={19} className="mt-0.5 shrink-0 text-slate-400" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        {booking.parkingAreaName || `Parking area #${booking.parkingAreaId}`}
                      </p>
                      {booking.parkingAreaAddress && (
                        <p className="mt-1 text-sm text-slate-500">
                          {booking.parkingAreaAddress}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CarFront size={19} className="mt-0.5 shrink-0 text-slate-400" />
                    <p className="text-sm text-slate-700">
                      Slot: {booking.slotNumber || booking.slotId}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-500">Arrival</p>
                    <p className="mt-1 font-medium text-slate-900">
                      {formatDateTime(booking.startTime)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Departure</p>
                    <p className="mt-1 font-medium text-slate-900">
                      {formatDateTime(booking.endTime)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <p className="text-sm text-slate-500">Booking amount</p>
                  <p className="text-xl font-bold text-slate-900">
                    ₹{booking.totalAmount ?? '—'}
                  </p>
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  Created: {formatDateTime(booking.createdAt)}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default OwnerBookings
