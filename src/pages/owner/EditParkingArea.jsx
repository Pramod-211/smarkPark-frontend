
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getParkingAreaById,
  updateParkingArea,
} from '../../services/parkingService'

const initialForm = {
  name: '',
  address: '',
  city: '',
  latitude: '',
  longitude: '',
  totalSlots: '',
  pricePerHour: '',
  openingTime: '',
  closingTime: '',
}

export default function EditParkingArea() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    async function loadParkingArea() {
      try {
        const area = await getParkingAreaById(id)

        setForm({
          name: area.name ?? '',
          address: area.address ?? '',
          city: area.city ?? '',
          latitude: area.latitude ?? '',
          longitude: area.longitude ?? '',
          totalSlots: area.totalSlots ?? '',
          pricePerHour: area.pricePerHour ?? '',
          openingTime: area.openingTime?.slice(0, 5) ?? '',
          closingTime: area.closingTime?.slice(0, 5) ?? '',
        })
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Failed to load parking area.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadParkingArea()
  }, [id])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const payload = {
        ...form,
        latitude:
          form.latitude === '' ? null : Number(form.latitude),
        longitude:
          form.longitude === '' ? null : Number(form.longitude),
        totalSlots: Number(form.totalSlots),
        pricePerHour: Number(form.pricePerHour),
      }

      await updateParkingArea(id, payload)

      setSuccess('Parking area updated successfully.')

      setTimeout(() => {
        navigate('/owner/parking-areas')
      }, 800)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to update parking area.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="p-6">Loading parking area...</div>
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-2 text-2xl font-bold">
        Edit Parking Area
      </h1>

      <p className="mb-6 text-sm text-gray-500">
        Update your parking area details. Total slot capacity
        cannot be changed here.
      </p>

      {error && (
        <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
          {success}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 rounded-xl border p-6 sm:grid-cols-2"
      >
        <Field
          label="Parking Area Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <Field
          label="City"
          name="city"
          value={form.city}
          onChange={handleChange}
          required
        />

        <div className="sm:col-span-2">
          <Field
            label="Address"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
          />
        </div>

        <Field
          label="Latitude"
          name="latitude"
          type="number"
          value={form.latitude}
          onChange={handleChange}
          step="any"
        />

        <Field
          label="Longitude"
          name="longitude"
          type="number"
          value={form.longitude}
          onChange={handleChange}
          step="any"
        />

        <div>
          <label className="mb-1 block text-sm font-medium">
            Total Slots
          </label>
          <input
            value={form.totalSlots}
            readOnly
            className="w-full rounded-lg border bg-gray-100 p-3 text-gray-600"
          />
        </div>

        <Field
          label="Price Per Hour (₹)"
          name="pricePerHour"
          type="number"
          value={form.pricePerHour}
          onChange={handleChange}
          min="0.01"
          step="0.01"
          required
        />

        <Field
          label="Opening Time"
          name="openingTime"
          type="time"
          value={form.openingTime}
          onChange={handleChange}
          required
        />

        <Field
          label="Closing Time"
          name="closingTime"
          type="time"
          value={form.closingTime}
          onChange={handleChange}
          required
        />

        <div className="flex gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/owner/parking-areas')}
            className="rounded-lg border px-5 py-3 font-medium hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = false,
  step,
  min,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1 block text-sm font-medium"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        step={step}
        min={min}
        className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
      />
    </div>
  )
}
