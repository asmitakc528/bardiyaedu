import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

const facilities = [
  {
    title: 'Smart Classrooms',
    desc: 'Technology-enabled classrooms with digital boards for interactive learning.',
    img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Science Laboratory',
    desc: 'Well-equipped physics, chemistry, and biology labs for hands-on experiments.',
    img: 'https://images.unsplash.com/photo-1582719478260-c8d5561f75b0?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Computer Laboratory',
    desc: 'Modern computer lab with latest systems and high-speed internet.',
    img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Library',
    desc: 'A rich collection of books, journals, and digital resources for all ages.',
    img: 'https://images.unsplash.com/photo-1521587760476-62121ab402a7?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Sports & Playground',
    desc: 'Spacious playground and sports facilities for physical development.',
    img: 'https://images.unsplash.com/photo-1579684347011-3e6e6986677d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Transportation',
    desc: 'Safe and reliable school transport with GPS tracking and trained staff.',
    img: 'https://images.unsplash.com/photo-1544620347-cd645769356d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Drinking Water & Sanitation',
    desc: 'Clean drinking water and hygienic sanitation facilities across campus.',
    img: 'https://images.unsplash.com/photo-1558981806-ec5178f8f085?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Extracurricular Activities',
    desc: 'Music, dance, art, drama, and clubs for holistic student development.',
    img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Safe & Secure Environment',
    desc: 'CCTV-monitored campus with trained security personnel and controlled access.',
    img: 'https://images.unsplash.com/photo-1519388578378-d63b1e1e0d3d?auto=format&fit=crop&w=800&q=80',
  },
]

export default function Facilities() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl text-navy-800 font-bold mb-4">Our Facilities</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Everything a child needs to learn, play, and grow.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {facilities.map((f) => (
            <div key={f.title} className="group relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition">
              <img src={f.img} alt={f.title} className="w-full h-48 object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-6">
                <div>
                  <h3 className="font-display text-xl text-white font-bold mb-1">{f.title}</h3>
                  <p className="text-sm text-gold-200">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}