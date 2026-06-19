import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'
import api from '../../services/api'

export default function UserProfile() {
  const { user, updateUser } = useAuth()
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const updated = await api.put('/users/me', form)
      updateUser(updated)
      toast.success('Profile updated!')
    } catch (err) {
      toast.error(err.message || 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  return (
    <div className="space-y-6 max-w-lg">
      <h1 className="font-display text-2xl font-bold text-gray-900">My Profile</h1>

      <div className="card p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center text-2xl font-bold text-primary-700">
            {user?.name?.[0]}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{user?.name}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full name" value={form.name} onChange={set('name')} required />
          <Input label="Phone number" value={form.phone} onChange={set('phone')} placeholder="+234 800 000 0000" />
          <Input label="Email" value={user?.email || ''} disabled hint="Email cannot be changed" />
          <Button type="submit" loading={loading}>Save changes</Button>
        </form>
      </div>
    </div>
  )
}
