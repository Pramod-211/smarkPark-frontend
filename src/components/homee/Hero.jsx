
import {
  ArrowRight,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ParkingSearchForm from '../parking/ParkingSearchForm'

function Hero() {

  const navigate = useNavigate()

  function handleSearch(criteria) {
    const params = new URLSearchParams({
      city: criteria.city,
      startTime: criteria.startTime,
      endTime: criteria.endTime,
    })

    navigate(`/parking?${params.toString()}`)
  }

  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Background effects */}
      <div className="absolute -right-32 -top-40 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />

      <div className="absolute -bottom-48 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2 lg:px-8 lg:py-28">
        {/* Hero content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Parking, made simpler
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your parking spot.
            <span className="block text-emerald-400">
              Without the hassle.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Discover parking areas, check availability for your time slot,
            and reserve a space before you arrive.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">


            <button
              type="button"
              onClick={() => navigate('/parking')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 font-semibold text-white transition hover:bg-emerald-400"
            >
              Find parking
              <ArrowRight size={18} />
            </button>



            <a
              href="#how-it-works"
              className="rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              How it works
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300">
            <span className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-emerald-400" />
              Time-based availability
            </span>

            <span className="flex items-center gap-2">
              <Clock size={17} className="text-emerald-400" />
              Simple reservations
            </span>
          </div>
        </div>

        {/* Parking search form */}
        <div className="w-full">
          <ParkingSearchForm onSearch={handleSearch} />
        </div>
      </div>
    </section>
  )
}

export default Hero
