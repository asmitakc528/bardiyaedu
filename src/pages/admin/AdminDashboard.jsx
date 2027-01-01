import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import Modal from '../../components/common/Modal'
import { apiClient, getUser } from '../../api/client'

const ALL_TABS = [
  { id: 'Overview', label: 'Overview', icon: '📊', roles: ['admin', 'moderator'] },
  { id: 'Students', label: 'Users', icon: '👨‍🎓', roles: ['admin'] },
  { id: 'Attendance', label: 'Attendance', icon: '📅', roles: ['admin', 'moderator'] },
  { id: 'Notices', label: 'Notices', icon: '📢', roles: ['admin', 'moderator'] },
  { id: 'Gallery', label: 'Gallery', icon: '🖼️', roles: ['admin', 'moderator'] },
  { id: 'Admissions', label: 'Admissions', icon: '📝', roles: ['admin', 'moderator'] },
  { id: 'Messages', label: 'Contact Messages', icon: '✉️', roles: ['admin', 'moderator'] },
  { id: 'School Info', label: 'School Info', icon: '🏫', roles: ['admin'] },
  { id: 'Trash', label: 'Trash', icon: '🗑️', roles: ['admin'] },
]

const inputCls = 'w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none text-sm'
const btnPrimary = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy-700 text-white text-sm font-semibold hover:bg-navy-600 transition shadow-sm'
const btnGold = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gold-500 text-navy-900 text-sm font-semibold hover:bg-gold-400 transition shadow-sm'
const btnGhost = 'px-3 py-1.5 rounded-lg text-xs font-medium border hover:bg-gray-50 transition'

const roleBadge = (role) => {
  if (role === 'student') return 'bg-navy-100 text-navy-700'
  if (role === 'parent') return 'bg-gold-100 text-gold-700'
  if (role === 'moderator') return 'bg-purple-100 text-purple-700'
  return 'bg-emerald-100 text-emerald-700'
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [active, setActive] = useState('Overview')
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [notices, setNotices] = useState([])
  const [gallery, setGallery] = useState([])
  const [admissions, setAdmissions] = useState([])
  const [attendance, setAttendance] = useState([])
  const [messages, setMessages] = useState([])
  const [trash, setTrash] = useState([])
  const [school, setSchool] = useState(null)
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [modal, setModal] = useState(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({})

  const isAdmin = user?.role === 'admin'
  const tabs = ALL_TABS.filter((t) => t.roles.includes(user?.role))

  const flash = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  useEffect(() => {
    const u = getUser()
    if (!u || !['admin', 'moderator'].includes(u.role)) return navigate('/student-login')
    setUser(u)
  }, [navigate])

  const load = useCallback(async () => {
    if (!user) return
    setLoading(true)
    try {
      if (active === 'Overview') setStats(await apiClient.stats())
      if (active === 'Students') setUsers(await apiClient.users.list())
      if (active === 'Attendance') setAttendance(await apiClient.attendance.list())
      if (active === 'Notices') setNotices(await apiClient.notices.list())
      if (active === 'Gallery') setGallery(await apiClient.gallery.list())
      if (active === 'Admissions') setAdmissions(await apiClient.admissions.list())
      if (active === 'Messages') setMessages(await apiClient.contactMessages.list())
      if (active === 'School Info') setSchool(await apiClient.school())
      if (active === 'Trash') setTrash(await apiClient.trash.list())
    } catch (e) {
      flash(e.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }, [active, user])

  useEffect(() => { load() }, [load])

  useEffect(() => {
    if (active !== 'Overview' || !user) return
    const id = setInterval(async () => {
      try {
        const data = await apiClient.stats()
        setStats(data)
      } catch (e) { /* ignore polling errors */ }
    }, 5000)
    return () => clearInterval(id)
  }, [active, user])

  const logout = () => { localStorage.clear(); navigate('/') }

  const openModal = (type, data = {}) => { setForm(data); setModal({ type }) }
  const closeModal = () => { setModal(null); setForm({}) }

  const submitModal = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (modal.type === 'notice') {
        if (form.id) await apiClient.notices.update(form.id, form)
        else await apiClient.notices.create(form)
        flash(form.id ? 'Notice updated' : 'Notice added')
      }
      if (modal.type === 'gallery') {
        if (form.id) await apiClient.gallery.update(form.id, form)
        else await apiClient.gallery.create(form)
        flash(form.id ? 'Image updated' : 'Image added')
      }
      if (modal.type === 'user') {
        await apiClient.users.create(form)
        flash('User created')
      }
      if (modal.type === 'attendance') {
        if (form.id) await apiClient.attendance.updateStatus(form.id, form.status)
        else await apiClient.attendance.submit(form)
        flash(form.id ? 'Attendance updated' : 'Attendance recorded')
      }
      if (modal.type === 'school') {
        await apiClient.updateSchool(form)
        flash('School info updated')
      }
      if (modal.type === 'password') {
        await apiClient.changePassword(form.currentPassword, form.newPassword)
        flash('Password changed successfully')
      }
      closeModal()
      await load()
    } catch (err) {
      flash(err.message || 'Error saving')
    } finally {
      setSaving(false)
    }
  }

  const del = async (fn, msg) => {
    if (!window.confirm('Move this item to Trash? You can restore it later.')) return
    try {
      await fn()
      flash(msg || 'Moved to Trash')
      await load()
    } catch (err) {
      flash(err.message || 'Delete failed')
    }
  }

  const restore = async (item) => {
    try {
      await apiClient.trash.restore({ table_name: item.table_name, id: item.id })
      flash('Restored')
      await load()
    } catch (err) {
      flash(err.message || 'Restore failed')
    }
  }

  const permanentDelete = async (item) => {
    if (!window.confirm('Permanently delete this item? This cannot be undone.')) return
    try {
      await apiClient.trash.permanentDelete({ table_name: item.table_name, id: item.id })
      flash('Permanently deleted')
      await load()
    } catch (err) {
      flash(err.message || 'Delete failed')
    }
  }

  const headerTitle = active === 'Overview' ? (isAdmin ? 'Admin Dashboard' : 'Moderator Dashboard') : tabs.find((t) => t.id === active)?.label

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      {toast && (
        <div className="fixed top-24 right-6 z-[200] bg-navy-800 text-white px-5 py-3 rounded-xl shadow-xl text-sm font-medium animate-slide-in-right">
          {toast}
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-navy-800">{headerTitle}</h1>
            <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
              Signed in as <span className="font-semibold text-navy-700">{user?.username}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${roleBadge(user?.role)}`}>{user?.role}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => openModal('password')} className="px-4 py-2 rounded-lg bg-white border text-navy-700 text-sm font-medium hover:bg-gray-50 transition shadow-sm">
              🔑 Change Password
            </button>
            <button onClick={logout} className="px-4 py-2 rounded-lg bg-white border text-navy-700 text-sm font-medium hover:bg-gray-50 transition shadow-sm">
              Logout
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-6">
          <aside className="bg-white rounded-2xl shadow-sm border p-3 h-fit lg:sticky lg:top-24">
            <ul className="space-y-1">
              {tabs.map((t) => (
                <li key={t.id}>
                  <button
                    onClick={() => setActive(t.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${active === t.id ? 'bg-navy-700 text-white shadow' : 'text-navy-700 hover:bg-navy-50'}`}
                  >
                    <span>{t.icon}</span>
                    <span>{t.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="bg-white rounded-2xl shadow-sm border p-6 sm:p-8 min-h-[60vh]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-bold text-navy-800">{tabs.find((t) => t.id === active)?.label}</h2>
              {active === 'Students' && isAdmin && <button className={btnPrimary} onClick={() => openModal('user')}>+ Add User</button>}
              {active === 'Attendance' && <button className={btnPrimary} onClick={() => openModal('attendance', { date: new Date().toISOString().slice(0, 10), status: 'Present' })}>+ Record Attendance</button>}
              {active === 'Notices' && <button className={btnPrimary} onClick={() => openModal('notice', { type: 'Announcement', date: new Date().toISOString().slice(0, 10) })}>+ Add Notice</button>}
              {active === 'Gallery' && <button className={btnPrimary} onClick={() => openModal('gallery', { category: 'General' })}>+ Add Image</button>}
              {active === 'School Info' && school && isAdmin && <button className={btnGold} onClick={() => openModal('school', school)}>✏️ Rename / Edit</button>}
            </div>

            {loading && <div className="text-center py-10 text-gray-400">Loading...</div>}

            {active === 'Overview' && !loading && (
              <div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Students', value: stats?.students, color: 'from-navy-600 to-navy-800', icon: '👨‍🎓', tab: 'Students' },
                    { label: 'Teachers', value: stats?.teachers, color: 'from-gold-500 to-gold-600', icon: '👩‍🏫', tab: 'School Info' },
                    { label: 'Pending Admissions', value: stats?.pending, color: 'from-rose-500 to-rose-700', icon: '📝', tab: 'Admissions' },
                    { label: 'Notices', value: stats?.notices, color: 'from-emerald-500 to-emerald-700', icon: '📢', tab: 'Notices' },
                  ].map((s) => {
                    const hasTab = tabs.some(t => t.id === s.tab)
                    return (
                      <button
                        key={s.label}
                        onClick={() => hasTab && setActive(s.tab)}
                        disabled={!hasTab}
                        className={`bg-gradient-to-br ${s.color} text-white rounded-2xl p-5 shadow-lg text-left transition ${hasTab ? 'hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-pointer' : 'opacity-80 cursor-default'}`}
                      >
                        <div className="text-2xl mb-2">{s.icon}</div>
                        <div className="text-3xl font-bold">{s.value ?? '—'}</div>
                        <div className="text-xs opacity-80 mt-1 flex items-center justify-between">
                          <span>{s.label}</span>
                          {hasTab && <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded">View →</span>}
                        </div>
                      </button>
                    )
                  })}
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <button onClick={() => setActive('Admissions')} className="p-5 rounded-2xl border-2 border-dashed border-navy-200 hover:border-gold-400 hover:bg-gold-50 transition text-left">
                    <div className="font-semibold text-navy-700">📝 Review Admissions</div>
                    <div className="text-xs text-gray-500 mt-1">Approve or delete enquiries</div>
                  </button>
                  <button onClick={() => setActive('Notices')} className="p-5 rounded-2xl border-2 border-dashed border-navy-200 hover:border-gold-400 hover:bg-gold-50 transition text-left">
                    <div className="font-semibold text-navy-700">📢 Post a Notice</div>
                    <div className="text-xs text-gray-500 mt-1">Publish announcements</div>
                  </button>
                  <button onClick={() => setActive('Messages')} className="p-5 rounded-2xl border-2 border-dashed border-navy-200 hover:border-gold-400 hover:bg-gold-50 transition text-left">
                    <div className="font-semibold text-navy-700">✉️ Contact Messages</div>
                    <div className="text-xs text-gray-500 mt-1">Read enquiries from visitors</div>
                  </button>
                </div>
              </div>
            )}

            {active === 'Students' && !loading && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-navy-600 border-b-2 border-navy-100">
                      <th className="px-3 py-3 font-semibold">Username</th>
                      <th className="px-3 py-3 font-semibold">Role</th>
                      <th className="px-3 py-3 font-semibold">Joined</th>
                      <th className="px-3 py-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-gray-50 hover:bg-navy-50/40 transition">
                        <td className="px-3 py-3 font-medium text-navy-800">{u.username}</td>
                        <td className="px-3 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${roleBadge(u.role)}`}>{u.role}</span>
                        </td>
                        <td className="px-3 py-3 text-gray-500">{u.created_at}</td>
                        <td className="px-3 py-3 text-right">
                          {u.role !== 'admin' && (
                            <button onClick={() => del(() => apiClient.users.remove(u.id), 'User moved to Trash')} className={btnGhost + ' text-red-600 border-red-200 hover:bg-red-50'}>Delete</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {active === 'Notices' && !loading && (
              <div className="space-y-3">
                {notices.length === 0 && <p className="text-gray-400 text-center py-10">No notices yet.</p>}
                {notices.map((n) => (
                  <div key={n.id} className="flex items-center justify-between gap-4 p-4 border rounded-xl hover:shadow-sm transition">
                    <div>
                      <div className="font-semibold text-navy-800">{n.title}</div>
                      <div className="text-xs text-gray-500 mt-1">{n.type} · {n.date}</div>
                      <div className="text-xs text-gray-500 mt-1 max-w-xl line-clamp-1">{n.body}</div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => openModal('notice', n)} className={btnGhost + ' text-navy-600 border-navy-200'}>Edit</button>
                      {isAdmin && <button onClick={() => del(() => apiClient.notices.remove(n.id), 'Notice moved to Trash')} className={btnGhost + ' text-red-600 border-red-200 hover:bg-red-50'}>Delete</button>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {active === 'Gallery' && !loading && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.map((g) => (
                  <div key={g.id} className="relative group rounded-xl overflow-hidden border">
                    <img src={g.src} alt={g.title} className="w-full h-36 object-cover" />
                    <div className="p-2">
                      <div className="text-xs font-medium text-navy-700 truncate">{g.title}</div>
                      <div className="text-[10px] text-gray-400">{g.category}</div>
                    </div>
                    <div className="absolute inset-0 bg-navy-900/60 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-2">
                      <button onClick={() => openModal('gallery', g)} className="text-white text-xs bg-navy-600 px-3 py-1 rounded">Edit</button>
                      {isAdmin && <button onClick={() => del(() => apiClient.gallery.remove(g.id), 'Image moved to Trash')} className="text-white text-xs bg-red-600 px-3 py-1 rounded">Delete</button>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {active === 'Admissions' && !loading && (
              <div className="overflow-x-auto">
                {admissions.length === 0 && <p className="text-gray-400 text-center py-10">No admissions yet.</p>}
                {admissions.length > 0 && (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-navy-600 border-b-2 border-navy-100">
                        <th className="px-3 py-3 font-semibold">Student</th>
                        <th className="px-3 py-3 font-semibold">Class</th>
                        <th className="px-3 py-3 font-semibold">Contact</th>
                        <th className="px-3 py-3 font-semibold">Status</th>
                        <th className="px-3 py-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {admissions.map((a) => (
                        <tr key={a.id} className="border-b border-gray-50 hover:bg-navy-50/40 transition">
                          <td className="px-3 py-3 font-medium text-navy-800">{a.student_name}</td>
                          <td className="px-3 py-3">{a.class_applying}</td>
                          <td className="px-3 py-3 text-gray-500">{a.contact}</td>
                          <td className="px-3 py-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${a.status === 'Pending' ? 'bg-gold-100 text-gold-700' : a.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{a.status}</span>
                          </td>
                          <td className="px-3 py-3 text-right whitespace-nowrap">
                            {a.status !== 'Approved' && (
                              <button onClick={() => del(() => apiClient.admissions.updateStatus(a.id, 'Approved'), 'Approved')} className={btnGhost + ' text-emerald-600 border-emerald-200 hover:bg-emerald-50 mr-1'}>Approve</button>
                            )}
                            {isAdmin && <button onClick={() => del(() => apiClient.admissions.remove(a.id), 'Admission moved to Trash')} className={btnGhost + ' text-red-600 border-red-200 hover:bg-red-50'}>Delete</button>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {active === 'Messages' && !loading && (
              <div className="space-y-3">
                {messages.length === 0 && <p className="text-gray-400 text-center py-10">No messages yet.</p>}
                {messages.map((m) => (
                  <div key={m.id} className="p-4 border rounded-xl hover:shadow-sm transition">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-navy-800">{m.subject || '(No subject)'}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{m.name} · {m.email} · {m.created_at}</div>
                      </div>
                      {isAdmin && (
                        <button onClick={() => del(() => apiClient.contactMessages.remove(m.id), 'Message moved to Trash')} className={btnGhost + ' text-red-600 border-red-200 hover:bg-red-50 flex-shrink-0'}>Delete</button>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{m.message}</p>
                  </div>
                ))}
              </div>
            )}

            {active === 'School Info' && school && !loading && (
              <div className="space-y-4">
                {[
                  ['Name', school.name], ['Tagline', school.tagline], ['Address', school.address],
                  ['Phone', school.phone], ['Email', school.email], ['About', school.about],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col sm:flex-row sm:items-center gap-1 border-b border-gray-50 pb-3">
                    <span className="font-semibold text-navy-700 w-28">{label}</span>
                    <span className="text-gray-600 text-sm">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {active === 'Trash' && !loading && (
              <div>
                {trash.length === 0 && <p className="text-gray-400 text-center py-10">🗑️ Trash is empty.</p>}
                {trash.length > 0 && (
                  <div className="space-y-2">
                    {trash.map((t) => (
                      <div key={`${t.table_name}-${t.id}`} className="flex items-center justify-between gap-4 p-4 border rounded-xl">
                        <div>
                          <div className="font-semibold text-navy-800">{t.title}</div>
                          <div className="text-xs text-gray-500">{t.table_name} · {t.category || '—'} · {t.created_at}</div>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button onClick={() => restore(t)} className={btnGhost + ' text-emerald-600 border-emerald-200 hover:bg-emerald-50'}>Restore</button>
                          <button onClick={() => permanentDelete(t)} className={btnGhost + ' text-red-600 border-red-200 hover:bg-red-50'}>Delete Forever</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal open={modal?.type === 'notice'} title={form.id ? 'Edit Notice' : 'Add Notice'} onClose={closeModal}>
        <form onSubmit={submitModal} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Title</label>
            <input className={inputCls} value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Body</label>
            <textarea rows={3} className={inputCls} value={form.body || ''} onChange={(e) => setForm({ ...form, body: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">Type</label>
              <select className={inputCls} value={form.type || 'Announcement'} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {['Announcement', 'Admission', 'Exam', 'Event', 'Holiday', 'Circular'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">Date</label>
              <input type="date" className={inputCls} value={form.date || ''} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" disabled={saving} className={btnPrimary}>{saving ? 'Saving...' : form.id ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </Modal>

      <Modal open={modal?.type === 'gallery'} title={form.id ? 'Edit Image' : 'Add Image'} onClose={closeModal}>
        <form onSubmit={submitModal} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Title</label>
            <input className={inputCls} value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Category</label>
            <input className={inputCls} value={form.category || ''} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Image URL</label>
            <input className={inputCls} placeholder="https://..." value={form.src || ''} onChange={(e) => setForm({ ...form, src: e.target.value })} required />
          </div>
          {form.src && <img src={form.src} alt="preview" className="w-full h-32 object-cover rounded-lg border" />}
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" disabled={saving} className={btnPrimary}>{saving ? 'Saving...' : form.id ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </Modal>

      <Modal open={modal?.type === 'user'} title="Add Student / Parent" onClose={closeModal}>
        <form onSubmit={submitModal} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Username</label>
            <input className={inputCls} value={form.username || ''} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Password</label>
            <input type="password" className={inputCls} value={form.password || ''} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Role</label>
            <select className={inputCls} value={form.role || 'student'} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="student">Student</option>
              <option value="parent">Parent</option>
              <option value="moderator">Moderator</option>
            </select>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" disabled={saving} className={btnPrimary}>{saving ? 'Saving...' : 'Create'}</button>
          </div>
        </form>
      </Modal>

      <Modal open={modal?.type === 'school'} title="Edit School Info" onClose={closeModal}>
        <form onSubmit={submitModal} className="space-y-4">
          {[
            ['name', 'School Name'], ['tagline', 'Tagline'], ['address', 'Address'],
            ['phone', 'Phone'], ['email', 'Email'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block text-sm font-medium text-navy-700 mb-1">{label}</label>
              <input className={inputCls} value={form[key] || ''} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">About</label>
            <textarea rows={3} className={inputCls} value={form.about || ''} onChange={(e) => setForm({ ...form, about: e.target.value })} />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" disabled={saving} className={btnGold}>{saving ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </form>
      </Modal>

      <Modal open={modal?.type === 'password'} title="Change Password" onClose={closeModal}>
        <form onSubmit={submitModal} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Current Password</label>
            <input type="password" className={inputCls} value={form.currentPassword || ''} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">New Password</label>
            <input type="password" className={inputCls} value={form.newPassword || ''} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} minLength={6} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Confirm New Password</label>
            <input type="password" className={inputCls} value={form.confirmPassword || ''} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} minLength={6} required />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button
              type="submit"
              disabled={saving || form.newPassword !== form.confirmPassword}
              className={btnPrimary}
            >
              {saving ? 'Saving...' : 'Change Password'}
            </button>
          </div>
          {form.newPassword && form.confirmPassword && form.newPassword !== form.confirmPassword && (
            <p className="text-xs text-red-500 text-right">Passwords do not match</p>
          )}
        </form>
      </Modal>

      <Footer />
    </div>
  )
}
