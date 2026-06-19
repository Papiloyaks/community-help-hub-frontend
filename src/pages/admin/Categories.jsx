import { useState, useEffect } from 'react'
import { categoryService } from '../../services/categoryService'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Loader from '../../components/common/Loader'
import toast from 'react-hot-toast'
import { RiAddLine, RiDeleteBinLine } from 'react-icons/ri'

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ name: '', icon: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    categoryService.getAll()
      .then(setCategories)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const created = await categoryService.create(form)
      setCategories(prev => [...prev, created])
      setModal(false)
      setForm({ name: '', icon: '' })
      toast.success('Category created!')
    } catch (err) {
      toast.error(err.message || 'Failed to create category')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await categoryService.delete(id)
      setCategories(prev => prev.filter(c => c._id !== id))
      toast.success('Category deleted')
    } catch (err) {
      toast.error(err.message || 'Failed to delete')
    }
  }

  if (loading) return <Loader />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-gray-900">Categories</h1>
        <Button onClick={() => setModal(true)} className="flex items-center gap-2">
          <RiAddLine size={16} /> Add category
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {categories.map(cat => (
          <div key={cat._id} className="card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{cat.icon}</span>
              <span className="font-medium text-gray-900">{cat.name}</span>
            </div>
            <button
              onClick={() => handleDelete(cat._id)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            >
              <RiDeleteBinLine size={16} />
            </button>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="New category" size="sm">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input label="Category name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Cleaning" required />
          <Input label="Emoji icon" value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} placeholder="e.g. 🧹" />
          <Button type="submit" loading={saving} className="w-full">Create</Button>
        </form>
      </Modal>
    </div>
  )
}
