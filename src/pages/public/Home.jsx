import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import { CATEGORIES } from '../../constants/categories'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="badge-green mb-4 inline-block">Trusted by communities across Nigeria</span>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Find trusted help <br />
            <span className="text-primary-600 italic">in your community</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10">
            Connect with verified local service providers — from plumbers to tutors — reviewed by your neighbours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/providers" className="btn-primary text-base px-7 py-3">
              Browse Providers
            </Link>
            <Link to="/register?role=provider" className="btn-secondary text-base px-7 py-3">
              Offer Your Services
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl font-semibold text-gray-900 mb-8 text-center">
            Browse by category
          </h2>
          <motion.div
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.05 },
              },
            }}
          >
            {CATEGORIES.map(cat => {
              const Icon = cat.icon
              return (
                <motion.div
                  key={cat.id}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <Link
                    to={`/providers?category=${cat.id}`}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-100 bg-white hover:border-primary-200 hover:bg-primary-50 transition-colors group"
                  >
                    <motion.span
                      whileHover={{ scale: 1.15, rotate: -6 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      className="text-primary-600"
                    >
                      <Icon size={26} />
                    </motion.span>
                    <span className="text-xs font-medium text-gray-600 group-hover:text-primary-700 text-center">
                      {cat.label}
                    </span>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-2xl font-semibold text-gray-900 mb-12">How it works</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Search', desc: 'Browse providers by category or location near you.' },
              { step: '2', title: 'Connect', desc: 'View profiles, portfolios, and community reviews.' },
              { step: '3', title: 'Review', desc: 'Share your experience to help the community.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center font-display font-bold text-xl">
                  {step}
                </div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl font-semibold text-gray-900 mb-4">
            Are you a service provider?
          </h2>
          <p className="text-gray-500 mb-8">
            Create your profile, showcase your work, and get discovered by thousands of people in your area.
          </p>
          <Link to="/register?role=provider" className="btn-primary px-8 py-3 text-base">
            Join as a Provider
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
