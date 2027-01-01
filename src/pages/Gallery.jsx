import { useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

const categories = ['All', 'School Building', 'Classrooms', 'Annual Function', 'Sports', 'Cultural', 'Tours', 'Students']

const images = [
  { id: 1, cat: 'School Building', src: 'https://images.unsplash.com/photo-1541339907198-e08852cadf4b?auto=format&fit=crop&w=600&q=80' },
  { id: 2, cat: 'Classrooms', src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80' },
  { id: 3, cat: 'Annual Function', src: 'https://images.unsplash.com/photo-1517375310723-5a26500307d1?auto=format&fit=crop&w=600&q=80' },
  { id: 4, cat: 'Sports', src: 'https://images.unsplash.com/photo-1579684347011-3e6e6986677d?auto=format&fit=crop&w=600&q=80' },
  { id: 5, cat: 'Cultural', src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80' },
  { id: 6, cat: 'Tours', src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80' },
  { id: 7, cat: 'Students', src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80' },
  { id: 8, cat: 'Classrooms', src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80' },
]

export default function Gallery() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? images : images.filter((i) => i.cat === filter)

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-navy-800 font-bold mb-4">Gallery</h2>
          <p className="text-gray-600">Memorable moments from school life.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${filter === c ? 'bg-navy-700 text-white' : 'bg-navy-50 text-navy-700 hover:bg-navy-100'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((img) => (
            <div key={img.id} className="rounded-xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-md transition">
              <img src={img.src} alt={img.cat} className="w-full h-48 object-cover group-hover:scale-105 transition duration-300" />
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}