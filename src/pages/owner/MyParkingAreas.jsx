import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, MapPin, Plus, RefreshCw, ArrowLeft } from 'lucide-react'
import { getMyParkingAreas } from '../../services/parkingService'
import { updateParkingAreaStatus } from '../../services/parkingService'
import {
  Pencil,
  ChevronDown,
  Power,
} from 'lucide-react'

function MyParkingAreas() {
  const navigate = useNavigate()

  const [parkingAreas, setParkingAreas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [openStatusMenu, setOpenStatusMenu] = useState(null)
  const [updatingAreaId, setUpdatingAreaId] = useState(null)

  async function loadParkingAreas() {
    try {
      setLoading(true)
      setError('')

      const data = await getMyParkingAreas()
      setParkingAreas(data)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load your parking areas. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }
  async function handleStatusChange(areaId, status) {
    try {
      setError('')
      setUpdatingAreaId(areaId)

      await updateParkingAreaStatus(areaId, status)

      setOpenStatusMenu(null)
      await loadParkingAreas()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to update parking area status.'
      )
    } finally {
      setUpdatingAreaId(null)
    }
  }

  useEffect(() => {
    loadParkingAreas()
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
              My Parking Areas
            </h1>
            <p className="mt-2 text-slate-600">
              View the parking locations registered under your account.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadParkingAreas}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw size={18} />
              Refresh
            </button>

            <button
              onClick={() => navigate('/owner/parking-areas/new')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              <Plus size={20} />
              Add Parking Area
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-slate-500">
            Loading your parking areas...
          </div>
        ) : error ? (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5">
            <p className="text-red-700">{error}</p>
            <button
              onClick={loadParkingAreas}
              className="mt-3 font-semibold text-red-700 underline"
            >
              Try again
            </button>
          </div>
        ) : parkingAreas.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Building2 className="mx-auto text-slate-400" size={44} />
            <h2 className="mt-4 text-xl font-semibold text-slate-900">
              No parking areas yet
            </h2>
            <p className="mt-2 text-slate-600">
              Add your first parking area to get started.
            </p>
            <button
              onClick={() => navigate('/owner/parking-areas/new')}
              className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Add Parking Area
            </button>
          </div>
        ) : (
          <>
            <p className="mt-8 text-sm text-slate-500">
              {parkingAreas.length} parking area
              {parkingAreas.length === 1 ? '' : 's'} found
            </p>

            <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {parkingAreas.map((area) => (
                <article
                  key={area.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                        <Building2 size={24} />
                      </div>
                      <div>
                        <h2 className="font-bold text-slate-900">
                          {area.name}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                          ID: {area.id}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      {area.status}
                    </span>
                  </div>

                  <div className="mt-5 flex gap-2 text-sm text-slate-600">
                    <MapPin size={18} className="shrink-0 text-slate-400" />
                    <span>
                      {area.address}, {area.city}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                    <div>
                      <p className="text-sm text-slate-500">Price per hour</p>
                      <p className="mt-1 text-lg font-bold text-slate-900">
                        ₹{area.pricePerHour}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">Total slots</p>
                      <p className="mt-1 text-lg font-bold text-slate-900">
                        {area.totalSlots}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 text-sm text-slate-500">
                    Operating hours: {area.openingTime} – {area.closingTime}
                  </div>
                  <button
                    onClick={() => navigate(`/owner/parking-areas/${area.id}/slots`)}
                    className="mt-5 w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
                  >
                    Manage Slots
                  </button>

                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() =>
                        navigate(`/owner/parking-areas/${area.id}/edit`)
                      }
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <div className="relative flex-1">
                      <button
                        onClick={() =>
                          setOpenStatusMenu(
                            openStatusMenu === area.id ? null : area.id
                          )
                        }
                        disabled={updatingAreaId === area.id}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                      >
                        <Power size={16} />
                        {updatingAreaId === area.id
                          ? 'Updating...'
                          : 'Change Status'}
                        <ChevronDown size={16} />
                      </button>

                      {openStatusMenu === area.id && (
                        <div className="absolute right-0 z-20 mt-2 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                          {[
                            { value: 'ACTIVE', label: 'Active', color: 'text-green-700' },
                            { value: 'INACTIVE', label: 'Inactive', color: 'text-slate-700' },
                            {
                              value: 'MAINTENANCE',
                              label: 'Maintenance',
                              color: 'text-amber-700',
                            },
                          ].map((option) => (
                            <button
                              key={option.value}
                              disabled={
                                area.status === option.value ||
                                updatingAreaId === area.id
                              }
                              onClick={() =>
                                handleStatusChange(area.id, option.value)
                              }
                              className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 ${option.color}`}
                            >
                              {option.label}
                              {area.status === option.value ? ' (Current)' : ''}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default MyParkingAreas
