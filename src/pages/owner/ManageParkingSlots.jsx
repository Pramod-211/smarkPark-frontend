import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CarFront, Plus, RefreshCw } from 'lucide-react'
import {
  getParkingAreaSlots,
  createParkingSlot,
} from '../../services/slotService'

const initialForm = {
  slotNumber: '',
  vehicleType: 'CAR',
  floor: '',
}

function ManageParkingSlots() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [slots, setSlots] = useState([])
  const [parkingArea, setParkingArea] = useState(null)
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function loadSlots() {
    try {
      setLoading(true)
      setError('')
      const data = await getParkingAreaSlots(id)
      setSlots(data)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load parking slots.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSlots()
  }, [id])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')

    try {
      setSaving(true)

      const payload = {
        slotNumber: form.slotNumber.trim(),
        vehicleType: form.vehicleType,
        floor: form.floor === '' ? null : Number(form.floor),
      }

      await createParkingSlot(id, payload)

      setForm(initialForm)
      setShowForm(false)
      setSuccess('Parking slot created successfully.')
      await loadSlots()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to create parking slot.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate('/owner/parking-areas')}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to My Parking Areas
        </button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Manage Parking Slots
            </h1>
            <p className="mt-2 text-slate-600">
              View and add slots for this parking area.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Parking area ID: {id}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadSlots}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw size={18} />
              Refresh
            </button>

            <button
              onClick={() => {
                setError('')
                setSuccess('')
                setShowForm((previous) => !previous)
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              <Plus size={20} />
              Add Slot
            </button>
          </div>
        </div>

        {error && (
          <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div role="status" className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
            {success}
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold text-slate-900">Add New Slot</h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="slotNumber" className="mb-2 block text-sm font-medium text-slate-700">
                  Slot number
                </label>
                <input
                  id="slotNumber"
                  name="slotNumber"
                  value={form.slotNumber}
                  onChange={handleChange}
                  required
                  placeholder="e.g. A-101"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="vehicleType" className="mb-2 block text-sm font-medium text-slate-700">
                  Vehicle type
                </label>
                <select
                  id="vehicleType"
                  name="vehicleType"
                  value={form.vehicleType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option value="BIKE">Bike</option>
                  <option value="CAR">Car</option>
                  <option value="SUV">SUV</option>
                  <option value="EV">EV</option>
                </select>
              </div>

              <div>
                <label htmlFor="floor" className="mb-2 block text-sm font-medium text-slate-700">
                  Floor (optional)
                </label>
                <input
                  id="floor"
                  name="floor"
                  type="number"
                  value={form.floor}
                  onChange={handleChange}
                  placeholder="e.g. 1"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Create Slot'}
              </button>
            </div>
          </form>
        )}

        <div className="mt-8">
          <h2 className="text-xl font-bold text-slate-900">
            All Slots ({slots.length})
          </h2>

          {loading ? (
            <p className="py-12 text-center text-slate-500">Loading slots...</p>
          ) : slots.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <CarFront className="mx-auto text-slate-400" size={42} />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                No slots created yet
              </h3>
              <p className="mt-2 text-slate-600">
                Add your first parking slot to this area.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {slots.map((slot) => (
                <article
                  key={slot.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Slot {slot.slotNumber}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {slot.vehicleType}
                      </p>
                    </div>

                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${slot.status === 'AVAILABLE'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-slate-100 text-slate-700'
                      }`}>
                      {slot.status}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-600">
                    Floor: {slot.floor ?? 'Not specified'}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ManageParkingSlots
