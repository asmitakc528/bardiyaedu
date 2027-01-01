import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Academics from './pages/Academics'
import Admissions from './pages/Admissions'
import Facilities from './pages/Facilities'
import Gallery from './pages/Gallery'
import Notices from './pages/Notices'
import Contact from './pages/Contact'
import Login from './pages/Login'
import AdminDashboard from './pages/admin/AdminDashboard'
import StudentPortal from './pages/StudentPortal'
import ParentPortal from './pages/ParentPortal'

function PortalRoute({ section }) {
  const user = (() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null') } catch { return null }
  })()
  if (user?.role === 'parent') return <ParentPortal initialSection={section} />
  if (user?.role === 'student') return <StudentPortal initialSection={section} />
  return <Navigate to="/student-login" replace />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/notices" element={<Notices />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/student-login" element={<Login role="Student" />} />
        <Route path="/parent-login" element={<Login role="Parent" />} />
        <Route path="/student-portal" element={<StudentPortal />} />
        <Route path="/parent-portal" element={<ParentPortal />} />
        <Route path="/attendance" element={<PortalRoute section="attendance" />} />
        <Route path="/homework" element={<PortalRoute section="homework" />} />
        <Route path="/results" element={<PortalRoute section="results" />} />
        <Route path="/fees" element={<PortalRoute section="fees" />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App