import { useState, useEffect } from 'react'
import { useProvider } from '../../hooks/useProvider'
import { providerService } from '../../services/providerService'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Loader from '../../components/common/Loader'
import { CATEGORIES } from '../../constants/categories'
import toast from 'react-hot-toast'

export default function EditProfile() {
  const { provider, loading, setProvider } = useProvider()
  const [form, setForm] = useState({
    name: '', bio: '', category: '', location: '', phone: '', whatsapp: '',
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (provider) {
      setForm({
        name: provider.name || '',
        bio: provider.bio || '',
        category: provider.category || '',
        location: provider.location || '',
        phone: provider.phone || '',
        whatsapp: provider.whatsapp || '',
      })
    }
  }, [provider])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const updated = provider
        ? await providerService.updateProfile(form)
        : await providerService.createProfile(form)
      setProvider(updated)
      toast.success('Profile saved!')
    } catch (err) {
      toast.error(err.message || 'Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  if (loading) return <Loader />

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="font-display text-2xl font-bold text-gray-900">
        {provider ? 'Edit profile' : 'Create your profile'}
      </h1>

      <div className="card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Business / Display name" value={form.name} onChange={set('name')} required />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Category <span className="text-red-500">*</span></label>
            <select
              value={form.category}
              onChange={set('category')}
              className="input"
              required
            >
              <option value="">Select a category</option>
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.label}>{cat.icon} {cat.label}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Bio</label>
            <textarea
              value={form.bio}
              onChange={set('bio')}
              rows={4}
              placeholder="Describe your services, experience, and what makes you stand out…"
              className="input resize-none"
            />
          </div>
          <Input label="Location" value={form.location} onChange={set('location')} placeholder="e.g. Lekki, Lagos" />
          <Input label="Phone number" value={form.phone} onChange={set('phone')} placeholder="+234 800 000 0000" />
          <Input label="WhatsApp number" value={form.whatsapp} onChange={set('whatsapp')} placeholder="+234 800 000 0000" hint="Optional — customers can contact you directly" />
          <Button type="submit" loading={saving} className="w-full">
            {provider ? 'Save changes' : 'Create profile'}
          </Button>
        </form>
      </div>
    </div>
  )
}
