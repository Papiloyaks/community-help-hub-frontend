import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import Loader from '../../components/common/Loader'
import { ProviderDetails } from '../../components/providers/ProviderDetails'
import ProviderPortfolio from '../../components/providers/ProviderPortfolio'
import ProviderReviewsList from '../../components/providers/ProviderReviews'
import ReviewForm from '../../components/reviews/ReviewForm'
import Modal from '../../components/common/Modal'
import { providerService } from '../../services/providerService'
import { reviewService } from '../../services/reviewService'
import { useAuth } from '../../context/AuthContext'
import { useReviews } from '../../hooks/useReviews'
import { ROLES } from '../../constants/roles'
import { RiStarFill, RiMapPinLine, RiVerifiedBadgeLine, RiHeartLine } from 'react-icons/ri'
import toast from 'react-hot-toast'

const TABS = ['About', 'Portfolio', 'Reviews']

export default function ProviderProfile() {
  const { id } = useParams()
  const { user } = useAuth()
  const [provider, setProvider] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('About')
  const [reviewModal, setReviewModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { reviews, loading: reviewsLoading, addReview } = useReviews(id)

  useEffect(() => {
    providerService.getById(id)
      .then(setProvider)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  const handleReviewSubmit = async (data) => {
    setSubmitting(true)
    try {
      const review = await reviewService.create({ ...data, provider: id })
      addReview(review)
      setReviewModal(false)
      toast.success('Review submitted!')
    } catch (err) {
      toast.error(err.message || 'Failed to submit review')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <><Navbar /><Loader fullPage /></>

  if (!provider) return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center text-gray-400">Provider not found.</div>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-2xl bg-primary-100 flex items-center justify-center text-3xl font-bold text-primary-700 shrink-0 overflow-hidden">
              {provider.avatar
                ? <img src={provider.avatar} alt={provider.name} className="w-full h-full object-cover" />
                : provider.name?.[0]
              }
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-2xl font-bold text-gray-900">{provider.name}</h1>
                {provider.verified && (
                  <span className="flex items-center gap-1 badge-green">
                    <RiVerifiedBadgeLine size={13} /> Verified
                  </span>
                )}
              </div>
              <p className="text-primary-600 font-medium text-sm mt-0.5">{provider.category}</p>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span className="flex items-center gap-1.5 text-sm text-gray-500">
                  <RiStarFill size={15} className="text-amber-400" />
                  {provider.rating?.toFixed(1) || '—'} ({provider.reviewCount || 0} reviews)
                </span>
                {provider.location && (
                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <RiMapPinLine size={14} /> {provider.location}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button className="btn-secondary flex items-center gap-1.5">
                <RiHeartLine size={16} /> Save
              </button>
              {user?.role === ROLES.USER && (
                <button onClick={() => setReviewModal(true)} className="btn-primary">
                  Leave Review
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex gap-6">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 flex-1">
        {activeTab === 'About' && <ProviderDetails provider={provider} />}
        {activeTab === 'Portfolio' && <ProviderPortfolio items={provider.portfolio || []} />}
        {activeTab === 'Reviews' && <ProviderReviewsList reviews={reviews} loading={reviewsLoading} />}
      </div>

      {/* Review modal */}
      <Modal isOpen={reviewModal} onClose={() => setReviewModal(false)} title="Leave a review">
        <ReviewForm onSubmit={handleReviewSubmit} loading={submitting} />
      </Modal>

      <Footer />
    </div>
  )
}
