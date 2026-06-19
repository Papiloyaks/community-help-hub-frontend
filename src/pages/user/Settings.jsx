import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'
import api from '../../services/api'

export default function Settings() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (form.newPassword !== form.confirmPassword) {
      toast.error('Passwords do not match'); return
    }
    setLoading(true)
    try {
      await api.put('/users/me/password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      })
      toast.success('Password updated!')
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      toast.error(err.message || 'Failed to update password')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  return (
    <div className="space-y-6 max-w-lg">
      <h1 className="font-display text-2xl font-bold text-gray-900">Settings</h1>

      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Change password</h2>
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <Input label="Current password" type="password" value={form.currentPassword} onChange={set('currentPassword')} required />
          <Input label="New password" type="password" value={form.newPassword} onChange={set('newPassword')} hint="At least 6 characters" required />
          <Input label="Confirm new password" type="password" value={form.confirmPassword} onChange={set('confirmPassword')} required />
          <Button type="submit" loading={loading}>Update password</Button>
        </form>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-2">Sign out</h2>
        <p className="text-sm text-gray-500 mb-4">You'll be redirected to the home page.</p>
        <Button variant="secondary" onClick={handleLogout}>Sign out</Button>
      </div>

      <div className="card p-6 border-red-100">
        <h2 className="font-semibold text-red-600 mb-2">Danger zone</h2>
        <p className="text-sm text-gray-500 mb-4">Permanently delete your account and all data. This cannot be undone.</p>
        <Button variant="danger" onClick={() => toast.error('Contact support to delete your account.')}>
          Delete account
        </Button>
      </div>
    </div>
  )
}
