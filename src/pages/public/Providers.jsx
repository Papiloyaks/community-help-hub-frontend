import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import ProviderCard from '../../components/providers/ProviderCard'
import Pagination from '../../components/common/Pagination'
import Loader from '../../components/common/Loader'
import { providerService } from '../../services/providerService'
import { CATEGORIES } from '../../constants/categories'
import { RiSearchLine, RiFilterLine } from 'react-icons/ri'

export default function Providers() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [providers, setProviders] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const category = searchParams.get('category') || ''
  const search = searchParams.get('search') || ''

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const data = await providerService.getAll({ category, search, page, limit: 12 })
        setProviders(data.providers || [])
        setTotalPages(data.totalPages || 1)
      } catch {
        setProviders([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [category, search, page])

  const handleSearch = (e) => {
    e.preventDefault()
    const val = e.target.search.value.trim()
    setSearchParams(val ? { search: val } : {})
    setPage(1)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="bg-primary-50 py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-4">Find a provider</h1>
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                name="search"
                defaultValue={search}
                placeholder="Search by name or service…"
                className="input pl-10 h-11"
              />
            </div>
            <button type="submit" className="btn-primary h-11 px-6">Search</button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 flex gap-6 flex-1">
        {/* Category filter sidebar */}
        <aside className="w-48 shrink-0 hidden md:block">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <RiFilterLine size={14} /> Categories
          </p>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => { setSearchParams({}); setPage(1) }}
              className={`text-left px-3 py-2 rounded-xl text-sm transition-colors ${
                !category ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              All categories
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setSearchParams({ category: cat.id }); setPage(1) }}
                className={`text-left px-3 py-2 rounded-xl text-sm flex items-center gap-2 transition-colors ${
                  category === cat.id ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span>{cat.icon}</span> {cat.label}
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          {loading ? (
            <Loader />
          ) : providers.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-4xl mb-3">🔍</p>
              <p className="font-medium text-gray-600">No providers found</p>
              <p className="text-sm mt-1">Try a different search or category</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {providers.map(p => <ProviderCard key={p._id} provider={p} />)}
              </div>
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </main>
      </div>

      <Footer />
    </div>
  )
}
