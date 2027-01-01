import { useEffect, useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { apiClient } from '../api/client'

const typeColor = {
  Holiday: 'bg-blue-100 text-blue-700',
  Exam: 'bg-red-100 text-red-700',
  Admission: 'bg-gold-100 text-gold-700',
  Event: 'bg-green-100 text-green-700',
  Circular: 'bg-gray-100 text-gray-700',
}

export default function Notices() {
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiClient.notices.list().then(setNotices).finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-navy-800 font-bold mb-4">Notice Board</h2>
          <p className="text-gray-600">Latest announcements and updates for students and parents.</p>
        </div>
        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading notices...</div>
        ) : (
          <div className="space-y-4">
            {notices.map((n) => (
              <div key={n.id} className="flex gap-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="flex-shrink-0">
                  <div className="text-xs text-gray-500 font-medium">{n.date}</div>
                  <div className={`mt-2 text-xs px-3 py-1 rounded-full font-semibold ${typeColor[n.type] || 'bg-gray-100 text-gray-700'}`}>
                    {n.type}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-800 mb-1">{n.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{n.body}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  )
}