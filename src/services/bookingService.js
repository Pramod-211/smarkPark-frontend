
import api from './api'

export async function createBooking(bookingData) {
  const response = await api.post('/api/bookings', bookingData)
  return response.data
}

export async function getMyBookings() {
  const response = await api.get('/api/bookings')
  return response.data
}

export async function cancelBooking(bookingId) {
  const response = await api.patch(`/api/bookings/${bookingId}/cancel`)
  return response.data
}
export async function getOwnerBookings() {
  const response = await api.get('/api/bookings/owner')
  return response.data
}
