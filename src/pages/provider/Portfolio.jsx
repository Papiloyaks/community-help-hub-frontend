import { useState } from 'react'
import { providerService } from '../../services/providerService'
import { useProvider } from '../../hooks/useProvider'
import Loader from '../../components/common/Loader'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'
import { RiUploadLine, RiDeleteBinLine } from 'react-icons/ri'

export default function Portfolio() {
  const { provider, loading, setProvider } = useProvider()
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (!files.length) return
    setUploading(true)
    try {
      const formData = new FormData()
      files.forEach(f => formData.append('images', f))
      const updated = await providerService.uploadPortfolio(formData)
      setProvider(updated)
      toast.success('Images uploaded!')
    } catch (err) {
      toast.error(err.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (itemId) => {
    try {
      const updated = await providerService.deletePortfolioItem(itemId)
      setProvider(updated)
      toast.success('Item removed')
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    }
  }

  if (loading) return <Loader />

  const items = provider?.portfolio || []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-gray-900">Portfolio</h1>
        <label className="btn-primary cursor-pointer flex items-center gap-2">
          <RiUploadLine size={16} />
          {uploading ? 'Uploading…' : 'Upload images'}
          <input type="file" multiple accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>

      {items.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          <p className="text-3xl mb-3">🖼️</p>
          <p className="font-medium text-gray-600">No portfolio items yet</p>
          <p className="text-sm mt-1">Upload photos of your work to attract customers.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {items.map(item => (
            <div key={item._id} className="relative group rounded-xl overflow-hidden aspect-square bg-gray-100">
              <img src={item.url} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => handleDelete(item._id)}
                className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-lg text-red-500 opacity-0 group-hover:opacity-100 transition-opacity shadow"
              >
                <RiDeleteBinLine size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
