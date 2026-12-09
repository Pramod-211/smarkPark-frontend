
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import MainLayout from '../components/layout/MainLayout'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import MyBookings from '../pages/customer/MyBookings'
import NotFound from '../pages/NotFound'
import AddParkingArea from '../pages/owner/AddParkingArea'
import ManageParkingSlots from '../pages/owner/ManageParkingSlots'
import MyParkingAreas from '../pages/owner/MyParkingAreas'
import OwnerBookings from '../pages/owner/OwnerBookings'
import OwnerDashboard from '../pages/owner/OwnerDashboard'
import Home from '../pages/public/Home'
import ParkingDetails from '../pages/public/ParkingDetails'
import ParkingSearch from '../pages/public/ParkingSearch'
import EditParkingArea from '../pages/owner/EditParkingArea'
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/parking" element={<ParkingSearch />} />
          <Route path="/parking/:id" element={<ParkingDetails />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/owner/parking-areas" element={<MyParkingAreas />} />
          <Route path="/owner/parking-areas/new" element={<AddParkingArea />} />
          <Route
            path="/owner/parking-areas/:id/slots"
            element={<ManageParkingSlots />}
          />
          <Route path="/owner/bookings" element={<OwnerBookings />} />
          <Route
            path="/owner/parking-areas/:id/edit"
            element={<EditParkingArea />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
