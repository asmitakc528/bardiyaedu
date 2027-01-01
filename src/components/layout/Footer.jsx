import { Link } from 'react-router-dom'

const footerLinks = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Academics', to: '/academics' },
      { label: 'Admissions', to: '/admissions' },
      { label: 'Facilities', to: '/facilities' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Notice Board', to: '/notices' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Student & Parent',
    links: [
      { label: 'Attendance', to: '/attendance' },
      { label: 'Homework', to: '/homework' },
      { label: 'Results', to: '/results' },
      { label: 'Fee Payment', to: '/fees' },
    ],
  },
]

const socials = [
  { label: 'Facebook', icon: 'F', href: 'https://facebook.com' },
  { label: 'Instagram', icon: 'I', href: 'https://instagram.com' },
  { label: 'Twitter', icon: 'T', href: 'https://twitter.com' },
  { label: 'YouTube', icon: 'Y', href: 'https://youtube.com' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/school-award.jpg"
                alt="Bardiya Educational Academy Logo"
                className="w-10 h-10 aspect-square rounded-full object-cover border border-gold-500"
              />
              <div>
                <div className="font-display font-bold text-lg leading-tight">Bardiya Educational Academy</div>
                <div className="text-xs text-gold-300 tracking-wider mt-1">Thakurbaba-2, Partapur, Bardiya</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Bardiya Educational Academy: A premier institution dedicated to academic excellence and holistic growth, empowering bright futures.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded bg-navy-800 flex items-center justify-center text-gold-400 text-sm font-bold hover:bg-gold-500 hover:text-navy-900 transition">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-gold-400 font-semibold text-sm uppercase tracking-wider mb-6">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-gray-300 text-sm hover:text-gold-400 transition">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-navy-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p>© {new Date().getFullYear()} Bardiya Educational Academy. All rights reserved.</p>
            <p>Designed  with care for students, parents &amp; teachers</p>
          </div>
        </div>
      </div>
    </footer>
  )
}