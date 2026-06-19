import { useState, useEffect } from 'react'
import api from '../../services/api'
import Loader from '../../components/common/Loader'
import Pagination from '../../components/common/Pagination'
import toast from 'react-hot-toast'
import { RiVerifiedBadgeLine, RiSearchLine } from 'react-icons/ri'

export default function AdminProviders() {
  const [providers, setProviders] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const data = await api.get('/admin/providers', { params: { page, filter } })
        setProviders(data.providers || [])
        setTotalPages(data.totalPages || 1)
      } catch { setProviders([]) }
      finally { setLoading(false) }
    }
    fetch()
  }, [page, filter])

  const verify = async (id) => {
    try {
      await api.put(`/admin/providers/${id}/verify`)
      setProviders(prev => prev.map(p => p._id === id ? { ...p, verified: true } : p))
      toast.success('Provider verified!')
    } catch (err) {
      toast.error(err.message || 'Failed to verify')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="font-display text-2xl font-bold text-gray-900">Providers</h1>
        <div className="flex gap-2">
          {['all', 'pending', 'verified'].map(f => (
            <button
              key={f}
              onClick={() => { setFilter(f); setPage(1) }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${filter === f ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? <Loader /> : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Provider', 'Category', 'Rating', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {providers.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-10 text-gray-400">No providers found</td></tr>
              ) : providers.map(p => (
                <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center text-sm font-bold text-primary-700">
                        {p.name?.[0]}
                      </div>
                      <span className="font-medium text-gray-900">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{p.category}</td>
                  <td className="px-4 py-3 text-gray-500">{p.rating?.toFixed(1) ?? '—'}</td>
                  <td className="px-4 py-3">
                    {p.verified
                      ? <span className="badge-green flex items-center gap-1 w-fit"><RiVerifiedBadgeLine size={12} /> Verified</span>
                      : <span className="badge badge-amber">Pending</span>
                    }
                  </td>
                  <td className="px-4 py-3">
                    {!p.verified && (
                      <button onClick={() => verify(p._id)} className="text-xs text-primary-600 font-medium hover:underline">
                        Verify
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  )
}
