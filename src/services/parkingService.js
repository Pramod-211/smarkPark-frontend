import api from './api'

export async function getParkingAreas() {
  const response = await api.get('/api/parking-areas')
  return response.data
}

export async function getParkingAreaById(id) {
  const response = await api.get(`/api/parking-areas/${id}`)
  return response.data
}

export async function searchParkingByCity(city) {
  const response = await api.get(
    `/api/parking-areas/city/${encodeURIComponent(city)}`
  )

  return response.data
}

export async function getMyParkingAreas() {
  const response = await api.get('/api/parking-areas/owner/mine')
  return response.data
}

export async function createParkingArea(parkingAreaData) {
  const response = await api.post('/api/parking-areas', parkingAreaData)
  return response.data
}
export async function updateParkingArea(id, parkingAreaData) {
  const response = await api.put(
    `/api/parking-areas/${id}`,
    parkingAreaData
  )
  return response.data
}

export async function updateParkingAreaStatus(id, status) {
  const response = await api.patch(
    `/api/parking-areas/${id}/status`,
    null,
    { params: { status } }
  )
  return response.data
}
