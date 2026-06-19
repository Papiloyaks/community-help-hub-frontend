import { useState } from 'react'
import { Link } from 'react-router-dom'
import { authService } from '../../services/authService'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    try {
      await authService.forgotPassword(email)
      setSent(true)
    } catch (err) {
      toast.error(err.message || 'Failed to send reset email')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-gray-50">
      <Link to="/" className="flex items-center gap-2 mb-8">
        <span className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-sm">C</span>
        <span className="font-semibold text-gray-900">Community Hub</span>
      </Link>

      <div className="w-full max-w-sm card p-8 text-center">
        {sent ? (
          <>
            <p className="text-4xl mb-4">📬</p>
            <h1 className="font-display text-xl font-bold text-gray-900 mb-2">Check your inbox</h1>
            <p className="text-sm text-gray-500 mb-6">
              We've sent a password reset link to <strong>{email}</strong>.
            </p>
            <Link to="/login" className="btn-secondary w-full block text-center">Back to login</Link>
          </>
        ) : (
          <>
            <h1 className="font-display text-2xl font-bold text-gray-900 mb-1">Reset password</h1>
            <p className="text-sm text-gray-500 mb-6">Enter your email and we'll send you a reset link.</p>
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
              <Button type="submit" loading={loading} className="w-full">Send reset link</Button>
            </form>
            <Link to="/login" className="text-sm text-primary-600 hover:underline mt-4 inline-block">
              ← Back to login
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
