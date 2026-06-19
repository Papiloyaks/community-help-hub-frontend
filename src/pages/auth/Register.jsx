import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../constants/roles'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

const dashboardPath = {
  [ROLES.USER]: '/dashboard',
  [ROLES.PROVIDER]: '/provider/dashboard',
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const defaultRole = searchParams.get('role') === 'provider' ? ROLES.PROVIDER : ROLES.USER

  const [role, setRole] = useState(defaultRole)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email) errs.email = 'Email is required'
    if (form.password.length < 6) errs.password = 'Minimum 6 characters'
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const user = await register({ ...form, role })
      toast.success(`Account created! Welcome, ${user.name?.split(' ')[0]}.`)
      navigate(dashboardPath[user.role] || '/')
    } catch (err) {
      toast.error(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    setErrors(er => ({ ...er, [field]: undefined }))
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-gray-50">
      <Link to="/" className="flex items-center gap-2 mb-8">
        <span className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-sm">C</span>
        <span className="font-semibold text-gray-900">Community Hub</span>
      </Link>

      <div className="w-full max-w-md card p-8">
        <h1 className="font-display text-2xl font-bold text-gray-900 mb-1">Create an account</h1>
        <p className="text-sm text-gray-500 mb-6">Join thousands of community members</p>

        {/* Role selector */}
        <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-xl">
          {[
            { value: ROLES.USER, label: 'I need help' },
            { value: ROLES.PROVIDER, label: 'I offer services' },
          ].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setRole(value)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                role === value
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full name" value={form.name} onChange={set('name')} error={errors.name} placeholder="Chukwuemeka Obi" required />
          <Input label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} placeholder="you@example.com" required />
          <Input label="Password" type="password" value={form.password} onChange={set('password')} error={errors.password} placeholder="At least 6 characters" required />
          <Input label="Confirm password" type="password" value={form.confirmPassword} onChange={set('confirmPassword')} error={errors.confirmPassword} placeholder="Repeat password" required />
          <Button type="submit" loading={loading} className="w-full mt-2">Create account</Button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
