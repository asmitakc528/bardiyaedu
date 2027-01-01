import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

const SECTIONS = [
  { id: 'attendance', label: 'Attendance' },
  { id: 'homework', label: 'Homework' },
  { id: 'results', label: 'Results' },
  { id: 'fees', label: 'Fee Payment' },
]

export default function StudentPortal({ initialSection }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [active, setActive] = useState(initialSection || 'attendance')

  useEffect(() => {
    const u = localStorage.getItem('user')
    if (!u) return navigate('/student-login')
    const parsed = JSON.parse(u)
    if (parsed.role !== 'student') return navigate('/student-login')
    setUser(parsed)
  }, [navigate])

  useEffect(() => {
    if (!initialSection) return
    setActive(initialSection)
    requestAnimationFrame(() => {
      document.getElementById(initialSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [initialSection])

  const logout = () => { localStorage.clear(); navigate('/') }

  const selectTab = (id) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-navy-50">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl text-navy-800 font-bold">Student Portal</h2>
          <button onClick={logout} className="px-4 py-2 rounded-lg bg-navy-600 text-white text-sm hover:bg-navy-500 transition">Logout</button>
        </div>

        <h3 className="font-display text-xl text-navy-700 mb-4">Welcome back, {user?.username}</h3>

        <div className="flex flex-wrap gap-2 mb-8">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => selectTab(s.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${active === s.id ? 'bg-navy-700 text-white shadow' : 'bg-white text-navy-700 border hover:bg-navy-50'}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div id="attendance" className="scroll-mt-24 bg-white rounded-xl p-6 shadow-sm border mb-6">
          <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">Attendance</div>
          <div className="text-4xl font-bold text-navy-800">94%</div>
        </div>

        <div id="homework" className="scroll-mt-24 bg-white rounded-xl p-6 shadow-sm border mb-6">
          <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">Pending Assignments</div>
          <div className="text-4xl font-bold text-gold-600">2</div>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li className="flex justify-between border rounded p-3"><span>Mathematics — Chapter 5 exercises</span><span className="text-gray-400">Due Jan 8</span></li>
            <li className="flex justify-between border rounded p-3"><span>Science — Lab report</span><span className="text-gray-400">Due Jan 12</span></li>
          </ul>
        </div>

        <div id="results" className="scroll-mt-24 bg-white rounded-xl p-6 shadow-sm border mb-6">
          <div className="text-gray-500 text-xs uppercase tracking-wider mb-4">Results</div>
          <table className="w-full text-sm">
            <thead className="bg-navy-50">
              <tr>
                <th className="px-4 py-2 text-left text-navy-700">Subject</th>
                <th className="px-4 py-2 text-left text-navy-700">Marks</th>
                <th className="px-4 py-2 text-left text-navy-700">Grade</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Mathematics', '92', 'A+'],
                ['Science', '88', 'A'],
                ['English', '90', 'A+'],
                ['Social Studies', '84', 'A'],
              ].map(([s, m, g]) => (
                <tr key={s} className="border-t">
                  <td className="px-4 py-2">{s}</td>
                  <td className="px-4 py-2 text-gray-600">{m}</td>
                  <td className="px-4 py-2 text-navy-700 font-semibold">{g}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div id="fees" className="scroll-mt-24 bg-white rounded-xl p-6 shadow-sm border mb-6">
          <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">Fee Status</div>
          <div className="text-3xl font-bold text-emerald-600">Paid</div>
          <p className="text-sm text-gray-500 mt-2">Last payment: NPR 12,000 · Dec 5, 2025</p>
        </div>

        <div className="scroll-mt-24 bg-white rounded-xl p-6 shadow-sm border">
          <div className="text-gray-500 text-xs uppercase tracking-wider mb-4">Upcoming Exams</div>
          <table className="w-full text-sm">
            <thead className="bg-navy-50">
              <tr>
                <th className="px-4 py-2 text-left text-navy-700">Subject</th>
                <th className="px-4 py-2 text-left text-navy-700">Date</th>
                <th className="px-4 py-2 text-left text-navy-700">Time</th>
              </tr>
            </thead>
            <tbody>
              {['Mathematics', 'Science', 'English', 'Social Studies'].map((s, i) => (
                <tr key={s} className="border-t">
                  <td className="px-4 py-2">{s}</td>
                  <td className="px-4 py-2 text-gray-600">Jan {10 + i}, 2026</td>
                  <td className="px-4 py-2 text-gray-600">10:00 AM</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Footer />
    </div>
  )
}
