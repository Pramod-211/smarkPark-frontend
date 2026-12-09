
import { ParkingCircle } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <a href="/" className="flex items-center gap-2">
          <ParkingCircle size={23} className="text-emerald-600" />

          <span className="font-bold text-slate-900">
            Smart<span className="text-emerald-600">Park</span>
          </span>
        </a>

        <p className="text-sm text-slate-500">
          Smarter parking starts here.
        </p>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} SmartPark
        </p>
      </div>
    </footer>
  )
}

export default Footer
