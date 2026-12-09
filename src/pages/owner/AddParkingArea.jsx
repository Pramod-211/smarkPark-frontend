import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Building2 } from 'lucide-react'
import { createParkingArea } from '../../services/parkingService'

const initialForm = {
  name: '',
  address: '',
  city: '',
  latitude: '',
  longitude: '',
  totalSlots: '',
  pricePerHour: '',
  openingTime: '06:00',
  closingTime: '22:00',
}

function AddParkingArea() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (
      form.latitude !== '' &&
      (Number(form.latitude) < -90 || Number(form.latitude) > 90)
    ) {
      setError('Latitude must be between -90 and 90.')
      return
    }

    if (
      form.longitude !== '' &&
      (Number(form.longitude) < -180 || Number(form.longitude) > 180)
    ) {
      setError('Longitude must be between -180 and 180.')
      return
    }

    if (form.closingTime <= form.openingTime) {
      setError('Closing time must be later than opening time.')
      return
    }

    const payload = {
      name: form.name.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      latitude: form.latitude === '' ? null : Number(form.latitude),
      longitude: form.longitude === '' ? null : Number(form.longitude),
      totalSlots: Number(form.totalSlots),
      pricePerHour: Number(form.pricePerHour),
      openingTime: form.openingTime,
      closingTime: form.closingTime,
    }

    try {
      setLoading(true)
      await createParkingArea(payload)
      navigate('/owner/parking-areas', {
        state: { message: 'Parking area created successfully.' },
      })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create parking area. Please check your details and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { name: 'name', label: 'Parking area name', type: 'text', required: true },
    { name: 'address', label: 'Full address', type: 'text', required: true },
    { name: 'city', label: 'City', type: 'text', required: true },
    {
      name: 'latitude',
      label: 'Latitude (optional)',
      type: 'number',
      required: false,
      step: 'any',
    },
    {
      name: 'longitude',
      label: 'Longitude (optional)',
      type: 'number',
      required: false,
      step: 'any',
    },
    {
      name: 'totalSlots',
      label: 'Total parking slots',
      type: 'number',
      required: true,
      min: '1',
      step: '1',
    },
    {
      name: 'pricePerHour',
      label: 'Price per hour (₹)',
      type: 'number',
      required: true,
      min: '0.01',
      step: '0.01',
    },
    {
      name: 'openingTime',
      label: 'Opening time',
      type: 'time',
      required: true,
    },
    {
      name: 'closingTime',
      label: 'Closing time',
      type: 'time',
      required: true,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={() => navigate('/owner/parking-areas')}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to My Parking Areas
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Building2 size={26} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Add Parking Area
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Enter your parking location details.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={form[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    min={field.min}
                    max={field.name === 'latitude' ? '90' : field.name === 'longitude' ? '180' : undefined}
                    step={field.step}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              ))}
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate('/owner/parking-areas')}
                className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Creating...' : 'Create Parking Area'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddParkingArea
