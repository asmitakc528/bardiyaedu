import { useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Button from '../components/common/Button'
import { api } from '../api/client'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setStatus(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api('/contact', { method: 'POST', body: JSON.stringify(form) })
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-navy-800 font-bold mb-4">Contact Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">We'd love to hear from you.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="font-display text-xl text-navy-800 mb-4">Get in Touch</h3>
            <ul className="space-y-4 text-gray-600 text-sm mb-8">
              <li className="flex gap-3">
                <span className="font-bold text-gold-500">📍</span>
                <span>Thakurbaba Municipality-2, Partapur, Bardiya</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-gold-500">📞</span>
                <span>+91 98765 43210 / +91 11 2345 6789</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-gold-500">✉️</span>
                <span>info@bardiyaeducationalacademy.edu</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-gold-500">🕐</span>
                <span>Mon – Sat: 8:00 AM – 4:00 PM</span>
              </li>
            </ul>
            <div className="rounded-2xl overflow-hidden border h-64 bg-navy-50 flex items-center justify-center text-gray-500 text-sm">
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.1568552024996!2d81.31371597495107!3d28.474822491225634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a277ae78358f39%3A0x4ebff8da3d7e2924!2sBardiya%20Education%20Academy.!5e0!3m2!1sen!2sus!4v1798712963769!5m2!1sen!2sus"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border">
            <h3 className="font-display text-2xl text-navy-800 mb-6">Send a Message</h3>
            {status === 'success' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-green-800 text-sm text-center mb-4">
                Your message has been sent. We'll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-800 text-sm text-center mb-4">
                Could not send message. Please try again.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1">Name</label>
                <input name="name" value={form.name} onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1">Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1">Message</label>
                <textarea name="message" rows={4} value={form.message} onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 outline-none" required />
              </div>
              <Button type="submit" variant="primary" className="w-full">Send Message</Button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}