import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">About Community Help Hub</h1>
        <p className="text-lg text-gray-500 mb-8 leading-relaxed">
          We believe every community has incredible talent within it. Community Help Hub makes it easy to find, trust, and support local service providers — no middlemen, no guesswork.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { title: 'Our mission', body: 'To connect people with trusted service providers in their community through transparency and peer reviews.' },
            { title: 'Why we built this', body: 'Finding a reliable plumber, tutor, or tailor shouldn\'t require guesswork. We built this so communities can help each other.' },
            { title: 'Verified providers', body: 'Every provider goes through a manual verification process before being listed on the platform.' },
            { title: 'Built for Nigeria', body: 'We\'re starting in Nigeria with local context in mind — local categories, local trust, local impact.' },
          ].map(({ title, body }) => (
            <div key={title} className="card p-6">
              <h2 className="font-semibold text-gray-900 mb-2">{title}</h2>
              <p className="text-sm text-gray-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
