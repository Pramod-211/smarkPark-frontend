
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserRound, Mail, Phone, LockKeyhole, LoaderCircle } from 'lucide-react'

import { registerUser } from '../../services/authService'

function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
      })

      navigate('/login', {
        replace: true,
        state: { registered: true },
      })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed. Please check your details.'
      )
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    {
      name: 'name',
      label: 'Full name',
      type: 'text',
      placeholder: 'Your name',
      icon: UserRound,
      autoComplete: 'name',
    },
    {
      name: 'email',
      label: 'Email address',
      type: 'email',
      placeholder: 'you@example.com',
      icon: Mail,
      autoComplete: 'email',
    },
    {
      name: 'phone',
      label: 'Phone number',
      type: 'tel',
      placeholder: 'Your phone number',
      icon: Phone,
      autoComplete: 'tel',
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      placeholder: 'At least 8 characters',
      icon: LockKeyhole,
      autoComplete: 'new-password',
    },
  ]

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <h1 className="text-center text-3xl font-bold text-slate-900">
          Create your account
        </h1>

        <p className="mt-2 text-center text-sm text-slate-500">
          Join SmartPark to find and reserve parking.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {fields.map(({ name, label, type, placeholder, icon: Icon, autoComplete }) => (
            <div key={name}>
              <label htmlFor={`register-${name}`} className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 focus-within:border-emerald-500">
                <Icon size={18} className="shrink-0 text-slate-400" />
                <input
                  id={`register-${name}`}
                  name={name}
                  type={type}
                  placeholder={placeholder}
                  autoComplete={autoComplete}
                  required
                  minLength={name === 'password' ? 8 : undefined}
                  value={form[name]}
                  onChange={handleChange}
                  className="w-full py-3.5 text-sm outline-none"
                />
              </div>
            </div>
          ))}

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            {loading && <LoaderCircle size={18} className="animate-spin" />}
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-emerald-700 hover:text-emerald-800">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  )
}

export default Register
