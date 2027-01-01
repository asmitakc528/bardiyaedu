import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/notices', label: 'Notice Board' },
  { to: '/contact', label: 'Contact' },
  { to: '/student-login', label: 'Student Login' },
  { to: '/parent-login', label: 'Parent Login' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-navy-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/school-award.jpg"
              alt="Bardiya Educational Academy Logo"
              className="w-12 h-12 aspect-square rounded-full object-cover border-2 border-gold-500 shadow-md group-hover:scale-105 transition"
            />
            <div>
              <div className="font-display font-bold text-lg leading-tight">Bardiya Educational Academy</div>
              <div className="text-xs text-gold-300 tracking-wider">Thakurbaba-2, Partapur, Bardiya</div>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition ${isActive ? 'bg-gold-500 text-navy-900' : 'text-gray-100 hover:bg-navy-700'}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link
              to="/admissions"
              className="ml-3 px-4 py-2 rounded-md bg-gold-500 text-navy-900 font-semibold text-sm hover:bg-gold-400 transition shadow"
            >
              Apply Now
            </Link>
          </nav>
          <button
            className="lg:hidden p-2 rounded-md hover:bg-navy-700"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {open && (
          <div className="lg:hidden pb-4 space-y-1">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gold-500 text-navy-900' : 'text-gray-100 hover:bg-navy-700'}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}