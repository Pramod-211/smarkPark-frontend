
import {
  ArrowLeft,
  CarFront,
  CheckCircle2,
  Clock,
  LoaderCircle,
  MapPin,
  Search,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { useAuth } from '../../context/AuthContext'
import { createBooking } from '../../services/bookingService'
import { getParkingAreaById } from '../../services/parkingService'
import { getAvailableSlots } from '../../services/slotService'

function toLocalDateTimeValue(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function ParkingDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const [parkingArea, setParkingArea] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [slots, setSlots] = useState([])
  const [searched, setSearched] = useState(false)
  const [searchingSlots, setSearchingSlots] = useState(false)
  const [slotError, setSlotError] = useState('')
  const [selectedSlotId, setSelectedSlotId] = useState(null)

  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingError, setBookingError] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadParkingArea() {
      setLoading(true)
      setError('')

      try {
        const data = await getParkingAreaById(id)

        if (!cancelled) {
          setParkingArea(data)
        }
      } catch (err) {
        console.error('Failed to load parking area:', err)

        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            'Unable to load parking details.',
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadParkingArea()

    return () => {
      cancelled = true
    }
  }, [id])

  // Reset old booking feedback and selection.
  function resetBookingState() {
    setBookingError('')
    setBookingSuccess('')
    setSelectedSlotId(null)
  }

  // Clear stale availability when the requested period changes.
  function handleStartTimeChange(event) {
    setStartTime(event.target.value)
    setSlots([])
    setSearched(false)
    setSlotError('')
    resetBookingState()
  }

  function handleEndTimeChange(event) {
    setEndTime(event.target.value)
    setSlots([])
    setSearched(false)
    setSlotError('')
    resetBookingState()
  }

  async function loadAvailableSlots() {
    setSearchingSlots(true)
    setSlotError('')

    try {
      const data = await getAvailableSlots(id, startTime, endTime)
      setSlots(Array.isArray(data) ? data : [])
      setSearched(true)
    } catch (err) {
      console.error('Failed to load available slots:', err)

      setSlots([])
      setSearched(false)
      setSlotError(
        err.response?.data?.message ||
        'Unable to check availability. Please try again.',
      )
    } finally {
      setSearchingSlots(false)
    }
  }

  async function handleTimeSearch(event) {
    event.preventDefault()
    if (parkingArea.status !== 'ACTIVE') {
      setSlots([])
      setSelectedSlotId(null)
      setSearched(false)
      setSlotError(
        parkingArea.status === 'MAINTENANCE'
          ? 'This parking area is under maintenance.'
          : 'This parking area is inactive and cannot be booked.'
      )
      return
    }

    // Clear all feedback from the previous search or booking.
    setSlotError('')
    setBookingError('')
    setBookingSuccess('')
    setSelectedSlotId(null)
    setSlots([])
    setSearched(false)

    if (!startTime || !endTime) {
      setSlotError('Please select arrival and departure times.')
      return
    }

    if (new Date(startTime) <= new Date()) {
      setSlotError('Arrival must be in the future.')
      return
    }

    if (new Date(endTime) <= new Date(startTime)) {
      setSlotError('Departure must be later than arrival.')
      return
    }

    await loadAvailableSlots()
  }

  async function handleBooking() {
    setBookingError('')
    setBookingSuccess('')

    if (!isAuthenticated) {
      navigate('/login', {
        state: {
          from: {
            pathname: `/parking/${id}`,
          },
        },
      })
      return
    }

    if (selectedSlotId === null) {
      setBookingError('Please select an available parking slot.')
      return
    }

    if (!startTime || !endTime) {
      setBookingError('Please select arrival and departure times.')
      return
    }

    if (new Date(startTime) <= new Date()) {
      setBookingError('Arrival must be in the future.')
      return
    }

    if (new Date(endTime) <= new Date(startTime)) {
      setBookingError('Departure must be later than arrival.')
      return
    }

    try {
      setBookingLoading(true)

      const booking = await createBooking({
        slotId: selectedSlotId,
        startTime,
        endTime,
      })

      const bookingId = booking?.id ?? booking?.bookingId

      setBookingSuccess(
        `Booking created successfully${bookingId != null ? ` (Booking ID: ${bookingId})` : ''
        }.`,
      )

      // Clear selection after booking so another slot can be chosen.
      setSelectedSlotId(null)

      // Refresh availability for the same period.
      // The backend decides which slots are still available.
      await loadAvailableSlots()
    } catch (err) {
      console.error('Failed to create booking:', err)

      setBookingError(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        'Unable to create booking. Please try again.',
      )
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-slate-50">
        <LoaderCircle className="mr-3 animate-spin text-emerald-600" />
        Loading parking details...
      </section>
    )
  }

  if (error || !parkingArea) {
    return (
      <section className="min-h-[60vh] bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-red-100 bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Parking details unavailable
          </h1>

          <p role="alert" className="mt-3 text-sm text-red-600">
            {error || 'Parking area not found.'}
          </p>

          <Link
            to="/parking"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white"
          >
            <ArrowLeft size={18} />
            Back to parking
          </Link>
        </div>
      </section>
    )
  }

  const minimumDateTime = toLocalDateTimeValue(new Date())
  const selectedSlot = slots.find((slot) => slot.id === selectedSlotId)

  return (
    <section className="min-h-[70vh] bg-slate-50 px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/parking"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700"
        >
          <ArrowLeft size={18} />
          Back to parking
        </Link>

        {/* Parking information */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-950 px-6 py-10 text-white sm:px-10">
            <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-medium text-emerald-300">
              <CarFront size={16} className="mr-2" />
              Parking location
            </span>

            <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
              {parkingArea.name}
            </h1>

            <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-slate-300">
              <MapPin size={19} className="mt-1 shrink-0" />
              {parkingArea.address}, {parkingArea.city}
            </p>
          </div>

          <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-10">
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Price per hour</p>
              <p className="mt-2 text-3xl font-bold text-emerald-700">
                ₹{parkingArea.pricePerHour}
                <span className="ml-1 text-sm font-medium text-slate-500">
                  / hour
                </span>
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Total parking slots</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {parkingArea.totalSlots}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5 sm:col-span-2">
              <div className="flex items-center gap-2 text-slate-700">
                <Clock size={19} className="text-emerald-600" />
                <h2 className="font-semibold">Operating hours</h2>
              </div>
              <p className="mt-3 text-slate-600">
                {parkingArea.openingTime} – {parkingArea.closingTime}
              </p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-sm text-slate-500">Parking status</p>

              <span
                className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${parkingArea.status === 'ACTIVE'
                  ? 'bg-emerald-50 text-emerald-700'
                  : parkingArea.status === 'MAINTENANCE'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-red-50 text-red-700'
                  }`}
              >
                {parkingArea.status}
              </span>
            </div>
          </div>
        </div>
        {parkingArea.status !== 'ACTIVE' && (
          <div className="mt-8 rounded-xl bg-amber-50 p-4 text-amber-800">
            {parkingArea.status === 'MAINTENANCE'
              ? 'This parking area is under maintenance and is not accepting bookings.'
              : 'This parking area is inactive and is not accepting bookings.'}
          </div>
        )}

        {/* Availability search */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Check slot availability
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Select your parking period to see which slots are available.
          </p>

          <form
            onSubmit={handleTimeSearch}
            className="mt-6 grid gap-5 sm:grid-cols-2"
          >
            <div>
              <label
                htmlFor="arrival-time"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Arrival
              </label>

              <input
                id="arrival-time"
                type="datetime-local"
                required
                min={minimumDateTime}
                value={startTime}
                onChange={handleStartTimeChange}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label
                htmlFor="departure-time"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Departure
              </label>

              <input
                id="departure-time"
                type="datetime-local"
                required
                min={startTime || minimumDateTime}
                value={endTime}
                onChange={handleEndTimeChange}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <button
              type="submit"
              disabled={
                searchingSlots ||
                bookingLoading ||
                parkingArea.status !== 'ACTIVE'
              }
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
            >
              {searchingSlots ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Search size={18} />
              )}
              {searchingSlots ? 'Checking slots...' : 'Check availability'}
            </button>
          </form>

          {slotError && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {slotError}
            </p>
          )}

          {bookingError && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {bookingError}
            </p>
          )}

          {bookingSuccess && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
            >
              {bookingSuccess}
            </p>
          )}

          {/* Available slots */}
          {searched && (
            <div className="mt-8">
              <h3 className="text-lg font-bold text-slate-900">
                Available slots ({slots.length})
              </h3>

              {slots.length === 0 ? (
                <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                  No slots are available for the selected time.
                </p>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {slots.map((slot) => {
                    const selected = selectedSlotId === slot.id

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        aria-pressed={selected}
                        disabled={bookingLoading}
                        onClick={() => {
                          setSelectedSlotId(slot.id)
                          setBookingError('')
                          setBookingSuccess('')
                        }}
                        className={`rounded-2xl border p-5 text-left transition ${selected
                          ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-100'
                          : 'border-slate-200 hover:border-emerald-400'
                          } disabled:cursor-not-allowed disabled:opacity-60`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-bold text-slate-900">
                            Slot {slot.slotNumber}
                          </span>

                          {selected ? (
                            <CheckCircle2
                              className="text-emerald-600"
                              size={20}
                            />
                          ) : (
                            <CarFront
                              className="text-slate-400"
                              size={20}
                            />
                          )}
                        </div>

                        <p className="mt-3 text-sm text-slate-600">
                          Vehicle: {slot.vehicleType}
                        </p>

                        <p className="mt-1 text-sm text-slate-600">
                          Floor: {slot.floor ?? 'Ground'}
                        </p>

                        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                          {slot.status}
                        </p>
                      </button>
                    )
                  })}
                </div>
              )}

              {selectedSlot && (
                <div className="mt-6 space-y-4">
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="font-semibold text-emerald-800">
                      Selected: Slot {selectedSlot.slotNumber}
                    </p>
                    <p className="mt-1 text-sm text-emerald-700">
                      Arrival: {startTime.replace('T', ' ')}
                    </p>
                    <p className="text-sm text-emerald-700">
                      Departure: {endTime.replace('T', ' ')}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleBooking}
                    disabled={bookingLoading || searchingSlots}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {bookingLoading && (
                      <LoaderCircle size={18} className="animate-spin" />
                    )}
                    {bookingLoading ? 'Creating booking...' : 'Book Now'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ParkingDetails
