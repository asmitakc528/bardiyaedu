import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Button from '../components/common/Button'

const objectives = [
  'Academic excellence through a child-centered curriculum.',
  'Moral and ethical development of every student.',
  'Physical, emotional, and social well-being.',
  'Preparation for responsible citizenship in a global world.',
]

const whyChoose = [
  { title: 'Personalized Attention', desc: 'Small class sizes ensure every child gets individual care.', icon: '👩‍🏫' },
  { title: 'Holistic Development', desc: 'Academics balanced with sports, arts, and life skills.', icon: '🌱' },
  { title: 'Safe & Secure Campus', desc: 'CCTV-monitored premises with trained security staff.', icon: '🛡️' },
  { title: 'Modern Infrastructure', desc: 'Smart labs, library, and activity centers.', icon: '🏫' },
]

const milestones = [
  { year: '2010', event: 'School established with Nursery to Class 5' },
  { year: '2015', event: 'Expanded to Class 10 with science stream' },
  { year: '2019', event: 'Smart classrooms and computer lab inaugurated' },
  { year: '2023', event: '100% board pass rate achieved' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-navy-800 font-bold mb-4">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">A legacy of excellence in education from Nursery to Class 10.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <h3 className="font-display text-2xl text-navy-700 mb-4">Our Story</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Bardiya Educational Academy was founded with a simple yet powerful vision: to provide quality, accessible education that nurtures both mind and character. Since our establishment, we have grown into a trusted name in school education, serving students from Nursery through Class 10.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe education is more than textbooks — it's about curiosity, confidence, and compassion. Our campus is a place where students discover their potential and grow into confident, responsible individuals.
            </p>
          </div>
          <div className="bg-navy-50 rounded-2xl p-8 border border-navy-100">
            <h3 className="font-display text-xl text-navy-700 mb-3">Vision</h3>
            <p className="text-gray-600 leading-relaxed mb-6 italic">"To be a center of excellence where every child blossoms into a confident, capable, and compassionate citizen."</p>
            <h3 className="font-display text-xl text-navy-700 mb-3">Mission</h3>
            <p className="text-gray-600 leading-relaxed italic">"To deliver holistic education that combines academic rigor with values, creativity, and life skills for lifelong success."</p>
          </div>
        </div>

        {/* Principal's message */}
        <section className="bg-navy-800 text-white rounded-2xl p-10 lg:p-16 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center">
            <img
              src="/principal.jpg"
              alt="Mr. Pushkar Lamichhane"
              className="w-32 h-32 rounded-full object-cover border-4 border-gold-500 flex-shrink-0 shadow-lg"
            />
            <div>
              <div className="font-display text-2xl text-gold-300 mb-1">Principal's Message</div>
              <div className="text-xl text-white font-semibold mb-4">Mr. Pushkar Lamichhane</div>
              <p className="text-gray-200 leading-relaxed max-w-lg">
                Dear parents and students, welcome to Bardiya Educational Academy. It is my privilege to lead a community where learning is joyful and every child is valued. We are committed to academic excellence and to nurturing the whole child — intellect, character, and creativity. Together, we build bright futures.
              </p>
            </div>
          </div>
        </section>

        {/* Objectives */}
        <div className="mb-12">
          <h3 className="font-display text-2xl text-navy-800 mb-6">Our Objectives</h3>
          <ul className="space-y-3 text-gray-600 leading-relaxed">
            {objectives.map((o, i) => (
              <li key={i} className="flex items-start gap-3 pl-2 relative">
                <span className="text-gold-500 font-bold mt-0.5">•</span>
                {o}
              </li>
            ))}
          </ul>
        </div>

        {/* Why choose */}
        <h3 className="font-display text-2xl text-navy-800 mb-6">Why Choose Bardiya Educational Academy?</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChoose.map((w) => (
            <div key={w.title} className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="text-3xl mb-3">{w.icon}</div>
              <h4 className="font-semibold text-navy-700 mb-2">{w.title}</h4>
              <p className="text-sm text-gray-600">{w.desc}</p>
            </div>
          ))}
        </div>

        {/* Milestones */}
        <div className="mt-16">
          <h3 className="font-display text-2xl text-navy-800 mb-6">Our Journey</h3>
          <div className="space-y-4">
            {milestones.map((m) => (
              <div key={m.year} className="flex items-center gap-4 border-l-4 border-gold-500 pl-6 py-2">
                <span className="font-display font-bold text-gold-600 text-sm w-16">{m.year}</span>
                <span className="text-gray-700 text-sm">{m.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}