
import api from './api'

export async function getAvailableSlots(parkingAreaId, startTime, endTime) {
  const response = await api.get(
    `/api/parking-areas/${parkingAreaId}/slots/available`,
    {
      params: {
        startTime,
        endTime,
      },
    }
  )

  return response.data
}
export async function getParkingAreaSlots(parkingAreaId) {
  const response = await api.get(
    `/api/parking-areas/${parkingAreaId}/slots`
  )
  return response.data
}

export async function createParkingSlot(parkingAreaId, slotData) {
  const response = await api.post(
    `/api/parking-areas/${parkingAreaId}/slots`,
    slotData
  )
  return response.data
}
