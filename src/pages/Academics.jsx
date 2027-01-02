import { useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Button from '../components/common/Button'

const classes = [
  { name: 'Nursery', age: '3-4 yrs' },
  { name: 'LKG', age: '4-5 yrs' },
  { name: 'UKG', age: '5-6 yrs' },
  { name: 'Class 1', age: '6-7 yrs' },
  { name: 'Class 2', age: '7-8 yrs' },
  { name: 'Class 3', age: '8-9 yrs' },
  { name: 'Class 4', age: '9-10 yrs' },
  { name: 'Class 5', age: '10-11 yrs' },
  { name: 'Class 6', age: '11-12 yrs' },
  { name: 'Class 7', age: '12-13 yrs' },
  { name: 'Class 8', age: '13-14 yrs' },
  { name: 'Class 9', age: '14-15 yrs' },
  { name: 'Class 10', age: '15-16 yrs' },
]

const subjects = [
  'English', 'Mathematics', 'Science', 'Social Studies', 'Hindi', 'Computer Science',
  'Environmental Studies', 'Art & Craft', 'Physical Education', 'Music', 'Moral Science'
]

const tabs = [
  { id: 'classes', label: 'Classes' },
  { id: 'subjects', label: 'Subjects' },
  { id: 'method', label: 'Teaching Method' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'calendar', label: 'Calendar' },
]

export default function Academics() {
  const [active, setActive] = useState('classes')

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-navy-800 font-bold mb-4">Academics</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">A complete curriculum from Nursery to Class 10.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${active === t.id ? 'bg-navy-700 text-white' : 'bg-navy-50 text-navy-700 hover:bg-navy-100'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {active === 'classes' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {classes.map((c) => (
              <div key={c.name} className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-100 hover:shadow-md transition hover:-translate-y-1">
                <div className="text-lg font-display font-bold text-navy-800">{c.name}</div>
                <div className="text-xs text-gray-500 mt-1">Age: {c.age}</div>
              </div>
            ))}
          </div>
        )}

        {active === 'subjects' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {subjects.map((s) => (
              <div key={s} className="bg-navy-50 rounded-lg p-4 text-center font-medium text-navy-800 text-sm hover:bg-gold-200 transition">
                {s}
              </div>
            ))}
          </div>
        )}

        {active === 'method' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-semibold text-navy-800 mb-2">Teaching Methodology</h3>
              <p className="text-gray-600 leading-relaxed">
                Our approach combines lecture-based instruction with hands-on activities, project-based learning, and peer collaboration. Teachers use differentiated instruction to accommodate diverse learning styles, supplemented by regular feedback, formative assessments, and digital tools.
              </p>
            </div>
          </div>
        )}

        {active === 'assessment' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-semibold text-navy-800 mb-2">Examination & Assessment System</h3>
              <ul className="text-gray-600 leading-relaxed space-y-2">
                <li>• Continuous and Comprehensive Evaluation (CCE) approach.</li>
                <li>• Unit tests, mid-term and annual examinations.</li>
                <li>• Formative assessments through quizzes, projects and activities.</li>
                <li>• Report cards shared with parents every term.</li>
              </ul>
            </div>
          </div>
        )}

        {active === 'calendar' && (
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-semibold text-navy-800 mb-2">Academic Calendar 2025-26</h3>
            <ul className="text-gray-600 leading-relaxed space-y-2 text-sm">
              <li>• Academic year: April 2025 – March 2026</li>
              <li>• Admission registration: February – March</li>
              <li>• Annual function: December</li>
              <li>• Board examinations: February – March</li>
              <li>• Summer vacation: May – June</li>
            </ul>
          </div>
        )}

        <div className="mt-12 text-center">
          <Button variant="primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Schedule a School Visit
          </Button>
        </div>
      </section>
      <Footer />
    </div>
  )
}