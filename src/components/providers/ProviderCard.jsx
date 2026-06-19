import { Link } from 'react-router-dom'
import { RiStarFill, RiMapPinLine, RiVerifiedBadgeLine } from 'react-icons/ri'
import { truncateText } from '../../utils/truncateText'

export default function ProviderCard({ provider }) {
  const {
    _id, name, category, location, rating, reviewCount,
    bio, avatar, verified,
  } = provider

  return (
    <Link
      to={`/providers/${_id}`}
      className="card p-5 hover:shadow-md transition-shadow group block"
    >
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl bg-primary-100 flex items-center justify-center shrink-0 overflow-hidden">
          {avatar
            ? <img src={avatar} alt={name} className="w-full h-full object-cover" />
            : <span className="text-2xl font-semibold text-primary-700">{name?.[0]}</span>
          }
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors truncate">
              {name}
            </h3>
            {verified && <RiVerifiedBadgeLine size={16} className="text-primary-500 shrink-0" />}
          </div>
          <p className="text-xs text-primary-600 font-medium mt-0.5">{category}</p>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <RiStarFill size={12} className="text-amber-400" />
              {rating?.toFixed(1) || '—'} ({reviewCount || 0})
            </span>
            {location && (
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <RiMapPinLine size={12} />
                {location}
              </span>
            )}
          </div>
        </div>
      </div>
      {bio && (
        <p className="mt-3 text-sm text-gray-500 leading-relaxed">
          {truncateText(bio, 100)}
        </p>
      )}
    </Link>
  )
}
