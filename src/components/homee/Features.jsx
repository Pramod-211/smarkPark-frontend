
import {
  MapPin,
  Clock,
  ShieldCheck,
} from 'lucide-react'

const features = [
  {
    icon: MapPin,
    title: 'Find nearby parking',
    description:
      'Discover parking areas by location and compare hourly prices before choosing a space.',
  },
  {
    icon: Clock,
    title: 'Check availability by time',
    description:
      'Choose your arrival and departure times to find slots available for your entire visit.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable reservations',
    description:
      'Avoid overlapping reservations with time-based availability checks and booking controls.',
  },
]

function Features() {
  return (
    <section id="features" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Why SmartPark
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Parking that works around you
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Spend less time searching and more time getting where you need to go.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                <Icon size={24} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
