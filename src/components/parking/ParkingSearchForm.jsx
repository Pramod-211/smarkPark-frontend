
import { useState } from 'react'
import { MapPin, Search, CalendarClock } from 'lucide-react'

function getLocalDateTime() {
  const now = new Date()
  const offset = now.getTimezoneOffset() * 60_000

  return new Date(now.getTime() - offset)
    .toISOString()
    .slice(0, 16)
}

function ParkingSearchForm({ onSearch }) {
  const [city, setCity] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [error, setError] = useState('')

  const minDateTime = getLocalDateTime()

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!city.trim()) {
      setError('Please enter a city or location.')
      return
    }

    if (!startTime || !endTime) {
      setError('Please select arrival and departure times.')
      return
    }

    const start = new Date(startTime).getTime()
    const end = new Date(endTime).getTime()
    const now = Date.now()

    if (start < now) {
      setError('Arrival time cannot be in the past.')
      return
    }

    if (end <= start) {
      setError('Departure must be later than arrival.')
      return
    }

    onSearch?.({
      city: city.trim(),
      startTime,
      endTime,
    })
  }

  return (
    <section
      id="find-parking"
      className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          <Search size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Find your parking
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Choose your location and parking time.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
        <div>
          <label
            htmlFor="parking-city"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            City or location
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-emerald-500">
            <MapPin
              size={19}
              className="shrink-0 text-slate-400"
              aria-hidden="true"
            />

            <input
              id="parking-city"
              name="city"
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="e.g. Bengaluru"
              autoComplete="address-level2"
              className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-slate-400"
              aria-invalid={Boolean(error && !city.trim())}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="parking-start"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            Arrival
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-emerald-500">
            <CalendarClock
              size={19}
              className="shrink-0 text-slate-400"
              aria-hidden="true"
            />

            <input
              id="parking-start"
              name="startTime"
              type="datetime-local"
              value={startTime}
              min={minDateTime}
              onChange={(event) => {
                setStartTime(event.target.value)

                if (
                  endTime &&
                  event.target.value &&
                  new Date(endTime) <= new Date(event.target.value)
                ) {
                  setEndTime('')
                }

                setError('')
              }}
              required
              className="w-full min-w-0 bg-transparent py-3.5 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="parking-end"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            Departure
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-emerald-500">
            <CalendarClock
              size={19}
              className="shrink-0 text-slate-400"
              aria-hidden="true"
            />

            <input
              id="parking-end"
              name="endTime"
              type="datetime-local"
              value={endTime}
              min={startTime || minDateTime}
              onChange={(event) => {
                setEndTime(event.target.value)
                setError('')
              }}
              required
              className="w-full min-w-0 bg-transparent py-3.5 text-sm outline-none"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="text-sm font-medium text-red-600"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-4 font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          <Search size={19} aria-hidden="true" />
          Search parking
        </button>
      </form>

      <p className="mt-4 text-center text-xs leading-5 text-slate-500">
        Find a parking space that fits your schedule.
      </p>
    </section>
  )
}

export default ParkingSearchForm
