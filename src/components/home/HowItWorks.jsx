
import {
  Search,
  CalendarCheck,
  CarFront,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Find a location',
    description:
      'Search for parking areas and compare available spaces and hourly prices.',
  },
  {
    number: '02',
    icon: CalendarCheck,
    title: 'Choose your time',
    description:
      'Select your arrival and departure times to check slot availability.',
  },
  {
    number: '03',
    icon: CarFront,
    title: 'Reserve your space',
    description:
      'Create your booking and manage your reservation from your account.',
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Simple process
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Three steps. One less worry.
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            From finding a space to managing your reservation.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <article key={number} className="relative">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-emerald-400">
                  <Icon size={23} />
                </div>

                <span className="text-sm font-bold tracking-widest text-emerald-600">
                  STEP {number}
                </span>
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

export default HowItWorks
