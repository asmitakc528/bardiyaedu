import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Button from '../components/common/Button'
import ImageSlider from '../components/common/ImageSlider'

const sliderImages = [
  '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg',
  '11.jpg', '12.jpg', '13.jpg', '14.jpg', '15.jpg', '16.jpg', '17.jpg',
  '18.jpg', '19.jpg', '20.webp',
].map((f) => `/slider/${f}`)

const highlights = [
  { title: 'Quality Education', desc: 'Comprehensive curriculum from Nursery to Class 10.', icon: '🎓' },
  { title: 'Experienced Teachers', desc: 'Dedicated faculty with years of teaching experience.', icon: '👩‍🏫' },
  { title: 'Smart Classrooms', desc: 'Technology-enabled classrooms for modern learning.', icon: '💻' },
  { title: 'Safe Environment', desc: 'A secure, caring environment for every child.', icon: '🛡️' },
]

const quickLinks = [
  { label: 'Admissions', to: '/admissions', color: 'bg-navy-600' },
  { label: 'Notice Board', to: '/notices', color: 'bg-gold-500 text-navy-900' },
  { label: 'Exam Results', to: '/results', color: 'bg-navy-600' },
  { label: 'Contact Us', to: '/contact', color: 'bg-navy-600' },
]

const achievements = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '1200+', label: 'Happy Students' },
  { value: '60+', label: 'Qualified Teachers' },
  { value: '100%', label: 'Board Pass Rate' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero with image slider */}
      <section className="relative h-[70vh] min-h-[500px]">
        <ImageSlider images={sliderImages} interval={3000} />
        <div className="absolute inset-0 bg-navy-900/60"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center text-white w-full">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-slide-up text-gold-400">
              Building Bright Futures Through Quality Education.
            </h1>
            <p className="text-lg sm:text-xl text-gold-200 mb-8 max-w-2xl mx-auto animate-fade-in">
              Providing quality education from Nursery to Class 10.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admissions">
                <Button variant="primary">Apply Now</Button>
              </Link>
              <Link to="/about">
                <Button variant="white">Learn More</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl text-navy-800 mb-4">Welcome to Bardiya Educational Academy</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              At Bardiya Educational Academy, we believe every child is unique and capable of great things. Our mission is to nurture young minds, instill values, and equip students with the skills they need for the future.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              From Nursery through Class 10, we offer a balanced curriculum that blends academic rigor with arts, sports, and character building.
            </p>
            <Link to="/about">
              <Button variant="outline">Read More</Button>
            </Link>
          </div>
          <img
            src="/school-award.jpg"
            alt="Bardiya Educational Academy students and awards"
            className="rounded-2xl shadow-xl w-full h-80 object-cover"
          />
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-navy-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-navy-800 text-center mb-12">Why Choose Us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition hover:-translate-y-1">
                <div className="text-4xl mb-4">{h.icon}</div>
                <h3 className="font-semibold text-navy-700 mb-2">{h.title}</h3>
                <p className="text-sm text-gray-600">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {achievements.map((a) => (
              <div key={a.label} className="p-6">
                <div className="font-display text-4xl font-bold text-gold-600 mb-2">{a.value}</div>
                <div className="text-sm text-gray-600 font-medium">{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-navy-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl text-white text-center mb-8">Quick Links</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickLinks.map((q) => (
              <Link
                key={q.label}
                to={q.to}
                className={`${q.color} text-white rounded-lg py-4 text-center font-semibold hover:opacity-90 transition block`}
              >
                {q.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}