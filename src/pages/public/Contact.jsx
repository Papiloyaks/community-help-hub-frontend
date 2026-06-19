import { useState } from 'react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // TODO: wire up contact API
    await new Promise(r => setTimeout(r, 800))
    toast.success('Message sent! We\'ll get back to you soon.')
    setForm({ name: '', email: '', message: '' })
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-xl mx-auto w-full px-4 sm:px-6 py-16">
        <h1 className="font-display text-4xl font-bold text-gray-900 mb-2">Contact us</h1>
        <p className="text-gray-500 mb-8">Questions, feedback, or partnership inquiries — we'd love to hear from you.</p>
        <form onSubmit={handleSubmit} className="space-y-5 card p-8">
          <Input
            label="Name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="Your full name"
            required
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            placeholder="you@example.com"
            required
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Message <span className="text-red-500">*</span></label>
            <textarea
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              rows={5}
              placeholder="How can we help?"
              className="input resize-none"
              required
            />
          </div>
          <Button type="submit" loading={loading} className="w-full">Send Message</Button>
        </form>
      </main>
      <Footer />
    </div>
  )
}
