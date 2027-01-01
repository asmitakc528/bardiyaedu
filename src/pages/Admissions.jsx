import { useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Button from '../components/common/Button'
import { apiClient } from '../api/client'

const steps = [
  { step: '1', title: 'Enquiry', desc: 'Submit the online admission enquiry form.' },
  { step: '2', title: 'Campus Visit', desc: 'Visit our campus and meet the admission team.' },
  { step: '3', title: 'Registration', desc: 'Complete the registration formalities.' },
  { step: '4', title: 'Admission Confirmation', desc: 'Confirm admission and pay the fees.' },
]

const eligible = [
  'Nursery: Age 3+ by March 31 of the admission year.',
  'LKG: Age 4+ by March 31 of the admission year.',
  'UKG: Age 5+ by March 31 of the admission year.',
  'Class 1 onwards: As per age eligibility and prior academic records.',
]

const documents = [
  'Birth certificate of the student',
  'Aadhaar card (student and parent)',
  'Previous school report card / transfer certificate (Class 1+)',
  'Passport-size photographs (4)',
  'Address proof',
]

const dates = [
  { date: 'February – March', event: 'Admission registration open' },
  { date: 'March – April', event: 'Campus visits and interactions' },
  { date: 'April', event: 'Admission confirmation & fee payment' },
  { date: 'First week of April', event: 'New academic session begins' },
]

const INITIAL = {
  studentName: '',
  dob: '',
  gender: '',
  classApplying: '',
  parentName: '',
  phone: '',
  email: '',
  address: '',
}

export default function Admissions() {
  const [form, setForm] = useState({ ...INITIAL })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setStatus(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await apiClient.admissions.submit({
        student_name: form.studentName,
        dob: form.dob,
        gender: form.gender,
        class_applying: form.classApplying,
        parent_name: form.parentName,
        contact: form.phone,
        email: form.email,
        address: form.address,
      })
      setStatus('success')
      setForm({ ...INITIAL })
    } catch {
      setStatus('error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-navy-800 font-bold mb-4">Admissions</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Admissions open for Nursery to Class 10.</p>
        </div>

        {/* Procedure */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {steps.map((s) => (
            <div key={s.title} className="text-center p-4 rounded-xl bg-white shadow-sm border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-gold-500 text-navy-900 font-bold flex items-center justify-center mx-auto mb-3 text-lg">
                {s.step}
              </div>
              <h4 className="font-semibold text-navy-700 mb-1">{s.title}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl border">
            <h3 className="font-display text-2xl text-navy-800 mb-8">Admission Enquiry Form</h3>
            {status === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800 text-center mb-6">
                Thank you! Your enquiry has been submitted successfully.
              </div>
            ) : status === 'error' ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800 text-center mb-6">
                Something went wrong. Please try again.
              </div>
            ) : null}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">Student Name</label>
                  <input
                    name="studentName" value={form.studentName} onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">Date of Birth</label>
                  <input type="date" name="dob" value={form.dob} onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">Gender</label>
                  <select name="gender" value={form.gender} onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none"
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">Applying for Class</label>
                  <select name="classApplying" value={form.classApplying} onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none"
                    required
                  >
                    <option value="">Select class</option>
                    <option value="Nursery">Nursery</option>
                    <option value="LKG">LKG</option>
                    <option value="UKG">UKG</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => (
                      <option key={c} value={`Class ${c}`}>Class {c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">Parent/Guardian Name</label>
                  <input name="parentName" value={form.parentName} onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">Contact Number</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1">Address</label>
                <textarea name="address" rows={3} value={form.address} onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none"
                  required
                />
              </div>
              <Button type="submit" variant="primary" disabled={submitting} className="w-full mt-2">
                {submitting ? 'Submitting...' : 'Submit Enquiry'}
              </Button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-navy-800 text-white rounded-2xl p-6">
              <h4 className="font-display text-xl text-gold-300 mb-4">Eligibility Criteria</h4>
              <ul className="text-gray-300 text-sm leading-relaxed space-y-3">
                {eligible.map((e, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-gold-500 font-bold">✓</span> {e}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h4 className="font-semibold text-navy-800 mb-4">Required Documents</h4>
              <ul className="text-gray-600 text-sm leading-relaxed space-y-3">
                {documents.map((d, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-gold-500 font-bold">✓</span> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-navy-50 rounded-2xl p-6 border border-navy-100">
              <h4 className="font-display text-lg text-navy-800 mb-4">Important Dates</h4>
              <ul className="text-gray-600 text-sm leading-relaxed space-y-2">
                {dates.map((d, i) => (
                  <li key={i} className="flex justify-between border-b pb-2 last:border-0">
                    <span>{d.event}</span>
                    <span className="font-semibold text-navy-700">{d.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}