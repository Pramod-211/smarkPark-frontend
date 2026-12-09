
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  CarFront,
  Clock,
  LoaderCircle,
  MapPin,
  RefreshCw,
  TicketCheck,
  XCircle,
} from 'lucide-react'

import {
  getMyBookings,
  cancelBooking,
} from '../../services/bookingService'

function formatDateTime(value) {
  if (!value) return '—'

  return new Date(value).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function formatAmount(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(Number(value ?? 0))
}

function getStatusStyle(status) {
  switch (status) {
    case 'CONFIRMED':
      return 'bg-emerald-50 text-emerald-700'
    case 'PENDING_PAYMENT':
      return 'bg-amber-50 text-amber-700'
    case 'CANCELLED':
      return 'bg-slate-100 text-slate-600'
    case 'EXPIRED':
      return 'bg-red-50 text-red-700'
    case 'COMPLETED':
      return 'bg-blue-50 text-blue-700'
    default:
      return 'bg-slate-100 text-slate-600'
  }
}

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cancellingId, setCancellingId] = useState(null)
  const [message, setMessage] = useState('')

  async function loadBookings() {
    setLoading(true)
    setError('')

    try {
      const data = await getMyBookings()
      setBookings(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to load bookings:', err)
      setError(
        err.response?.data?.message ||
        'Unable to load your bookings. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    async function fetchBookings() {
      try {
        setLoading(true)
        setError('')

        const data = await getMyBookings()
        setBookings(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load your bookings. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])

  async function handleCancel(booking) {
    const confirmed = window.confirm(
      `Cancel booking ${booking.bookingReference || booking.id}?`,
    )

    if (!confirmed) return

    setCancellingId(booking.id)
    setError('')
    setMessage('')

    try {
      const updatedBooking = await cancelBooking(booking.id)

      setBookings((current) =>
        current.map((item) =>
          item.id === booking.id
            ? { ...item, ...updatedBooking }
            : item,
        ),
      )

      setMessage(
        `Booking ${booking.bookingReference || booking.id} cancelled successfully.`,
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to cancel this booking.',
      )
    } finally {
      setCancellingId(null)
    }
  }

  return (
    <section className="min-h-[70vh] bg-slate-50 px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              My bookings
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              View and manage your parking reservations.
            </p>
          </div>

          <button
            type="button"
            onClick={loadBookings}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
            <button
              type="button"
              onClick={loadBookings}
              className="ml-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        {message && (
          <p
            role="status"
            className="mt-6 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            {message}
          </p>
        )}

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-slate-500">
            <LoaderCircle className="animate-spin text-emerald-600" />
            Loading your bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white px-6 py-14 text-center">
            <TicketCheck
              size={42}
              className="mx-auto text-slate-400"
            />

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No bookings yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Find a parking area and reserve your first slot.
            </p>

            <Link
              to="/parking"
              className="mt-6 inline-flex rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Find parking
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {bookings.map((booking) => {
              const canCancel = [
                'PENDING_PAYMENT',
                'CONFIRMED',
              ].includes(booking.status)

              return (
                <article
                  key={booking.id}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Booking reference
                      </p>

                      <h2 className="mt-1 text-xl font-bold text-slate-900">
                        {booking.bookingReference || `#${booking.id}`}
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        Booking ID: {booking.id}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(booking.status)}`}
                    >
                      {(booking.status || 'UNKNOWN').replaceAll('_', ' ')}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <CarFront
                        size={20}
                        className="mt-0.5 text-emerald-600"
                      />
                      <div>
                        <p className="text-sm text-slate-500">
                          Parking slot
                        </p>
                        <p className="mt-1 font-semibold text-slate-900">
                          {booking.slotNumber || `Slot ${booking.slotId}`}
                        </p>
                        <p className="mt-1 font-medium text-slate-800">
                          {booking.parkingAreaName || `Parking area #${booking.parkingAreaId}`}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {booking.parkingAreaAddress || 'Address unavailable'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CalendarDays
                        size={20}
                        className="mt-0.5 text-emerald-600"
                      />
                      <div>
                        <p className="text-sm text-slate-500">
                          Arrival
                        </p>
                        <p className="mt-1 font-medium text-slate-900">
                          {formatDateTime(booking.startTime)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        size={20}
                        className="mt-0.5 text-emerald-600"
                      />
                      <div>
                        <p className="text-sm text-slate-500">
                          Departure
                        </p>
                        <p className="mt-1 font-medium text-slate-900">
                          {formatDateTime(booking.endTime)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin
                        size={20}
                        className="mt-0.5 text-emerald-600"
                      />
                      <div>
                        <p className="text-sm text-slate-500">
                          Total amount
                        </p>
                        <p className="mt-1 text-lg font-bold text-slate-900">
                          {formatAmount(booking.totalAmount)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <p className="text-xs text-slate-500">
                      Created: {formatDateTime(booking.createdAt)}
                    </p>

                    {canCancel && (
                      <button
                        type="button"
                        onClick={() => handleCancel(booking)}
                        disabled={cancellingId === booking.id}
                        className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {cancellingId === booking.id ? (
                          <LoaderCircle
                            size={16}
                            className="animate-spin"
                          />
                        ) : (
                          <XCircle size={16} />
                        )}
                        {cancellingId === booking.id
                          ? 'Cancelling...'
                          : 'Cancel booking'}
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default MyBookings
