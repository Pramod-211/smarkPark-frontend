
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Search, MapPin, Clock } from 'lucide-react'
import { searchParkingByCity } from '../../services/parkingService'

function ParkingSearch() {
  const location = useLocation()
  const navigate = useNavigate()

  const params = new URLSearchParams(location.search)
  const initialCity = params.get('city') || ''

  const [city, setCity] = useState(initialCity)
  const [parkingAreas, setParkingAreas] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function fetchParkingAreas(searchCity) {
    if (!searchCity.trim()) {
      setError('Please enter a city.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const data = await searchParkingByCity(searchCity.trim())

      const areas = Array.isArray(data)
        ? data
        : Array.isArray(data?.content)
          ? data.content
          : null

      if (!areas) {
        console.error('Unexpected parking API response:', data)
        throw new Error('Unexpected response format from the parking API.')
      }

      setParkingAreas(areas)
    } catch (err) {
      console.error('Parking search failed:', err)
      setParkingAreas([])

      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to load parking areas. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Automatically fetch results when arriving with a city in the URL.
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search)
    const queryCity = searchParams.get('city') || ''

    setCity(queryCity)

    if (queryCity.trim()) {
      fetchParkingAreas(queryCity)
    } else {
      setParkingAreas([])
      setError('')
    }
  }, [location.search])

  async function handleSearch(event) {
    event.preventDefault()

    const trimmedCity = city.trim()

    if (!trimmedCity) {
      setError('Please enter a city.')
      return
    }

    const nextParams = new URLSearchParams(location.search)
    nextParams.set('city', trimmedCity)

    navigate(`/parking?${nextParams.toString()}`)
  }

  return (
    <section className="min-h-[70vh] bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Find parking
        </h1>

        <p className="mt-3 text-slate-600">
          Search parking areas by city.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 px-4">
            <MapPin size={20} className="shrink-0 text-emerald-600" />

            <input
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Enter a city, e.g. Bengaluru"
              aria-label="City"
              className="w-full py-3 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Search size={18} />
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {loading && (
          <p className="mt-8 text-center text-slate-600" role="status">
            Loading parking areas...
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {!loading && !error && parkingAreas.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <MapPin size={32} className="mx-auto text-slate-400" />

            <h2 className="mt-4 text-lg font-semibold text-slate-900">
              {city ? 'No parking areas found' : 'Search for a parking area'}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {city
                ? `No parking areas were returned for ${city}. Try another city.`
                : 'Enter a city above to find parking locations.'}
            </p>
          </div>
        )}

        {!loading && parkingAreas.length > 0 && (
          <>
            <h2 className="mt-10 text-xl font-bold text-slate-900">
              Parking areas ({parkingAreas.length})
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {parkingAreas.map((area) => (
                <article
                  key={area.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-slate-900">
                      {area.name}
                    </h3>

                    <span className="shrink-0 rounded-lg bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                      ₹{area.pricePerHour}/hr
                    </span>
                  </div>

                  <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-slate-600">
                    <MapPin size={17} className="mt-1 shrink-0" />
                    {area.address}, {area.city}
                  </p>

                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <Clock size={17} />
                    {area.openingTime} – {area.closingTime}
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate(`/parking/${area.id}`)}
                    className="mt-5 w-full rounded-xl border border-emerald-600 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-50"
                  >
                    View parking
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default ParkingSearch
