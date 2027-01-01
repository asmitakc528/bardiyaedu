const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const Database = require('better-sqlite3')
const path = require('path')

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me'
const PORT = process.env.PORT || 5000
const db = new Database(path.join(__dirname, 'school.db'))
db.pragma('journal_mode = WAL')

// ---------- schema ----------
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin','moderator','student','parent')),
  is_deleted INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS admissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_name TEXT NOT NULL,
  dob TEXT,
  gender TEXT,
  class_applying TEXT,
  parent_name TEXT,
  contact TEXT,
  email TEXT,
  address TEXT,
  status TEXT DEFAULT 'Pending',
  is_deleted INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  type TEXT DEFAULT 'Announcement',
  date TEXT,
  is_deleted INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS gallery (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT,
  src TEXT,
  is_deleted INTEGER DEFAULT 0,
  uploaded_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  is_deleted INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS school_info (
  id INTEGER PRIMARY KEY CHECK(id = 1),
  name TEXT,
  tagline TEXT,
  address TEXT,
  phone TEXT,
  email TEXT,
  about TEXT
);

CREATE TABLE IF NOT EXISTS attendance (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_name TEXT NOT NULL,
  class TEXT NOT NULL,
  date TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('Present','Absent','Late')),
  is_deleted INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);
`)

// ---------- migrations for pre-existing databases ----------
const tableCols = (t) => db.prepare(`PRAGMA table_info(${t})`).all().map((c) => c.name)
for (const t of ['users', 'admissions', 'notices', 'gallery', 'contact_messages']) {
  if (!tableCols(t).includes('is_deleted')) {
    db.exec(`ALTER TABLE ${t} ADD COLUMN is_deleted INTEGER DEFAULT 0`)
  }
}
// ensure users role CHECK allows 'moderator' (rebuild table if needed)
const usersSql = db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='users'").get()?.sql || ''
if (!usersSql.includes('moderator')) {
  db.exec(`
    PRAGMA foreign_keys=off;
    BEGIN;
    CREATE TABLE users_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('admin','moderator','student','parent')),
      is_deleted INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );
    INSERT INTO users_new(id,username,password,role,is_deleted,created_at)
      SELECT id,username,password,role,COALESCE(is_deleted,0),created_at FROM users;
    DROP TABLE users;
    ALTER TABLE users_new RENAME TO users;
    COMMIT;
    PRAGMA foreign_keys=on;
  `)
}

// seed defaults
const insertUser = db.prepare(
  'INSERT OR IGNORE INTO users(username,password,role) VALUES (?,?,?)'
)
insertUser.run('admin', bcrypt.hashSync('admin123', 10), 'admin')
insertUser.run('moderator', bcrypt.hashSync('moderator123', 10), 'moderator')
insertUser.run('student1', bcrypt.hashSync('student123', 10), 'student')
insertUser.run('parent1', bcrypt.hashSync('parent123', 10), 'parent')

const insertSchool = db.prepare(
  `INSERT OR IGNORE INTO school_info(id,name,tagline,address,phone,email,about)
   VALUES (1,'Bardiya Educational Academy','Thakurbaba-2, Partapur, Bardiya','Thakurbaba Municipality-2, Partapur, Bardiya','+91 98765 43210','info@bardiyaacademy.edu','A premier institution dedicated to building bright futures through academic excellence, character development, and holistic growth.')`
)
insertSchool.run()
db.prepare(
  `UPDATE school_info SET name=?, tagline=?, address=?, email=?, about=? WHERE id=1`
).run(
  'Bardiya Educational Academy',
  'Thakurbaba-2, Partapur, Bardiya',
  'Thakurbaba Municipality-2, Partapur, Bardiya',
  'info@bardiyaacademy.edu',
  'A premier institution dedicated to building bright futures through academic excellence, character development, and holistic growth.'
)

// seed notices/gallery only if the table is empty
if (db.prepare('SELECT COUNT(*) c FROM notices').get().c === 0) {
  const insertNotice = db.prepare(
    'INSERT INTO notices(title,body,type,date) VALUES (?,?,?,?)'
  )
  insertNotice.run('Welcome to Bardiya Educational Academy', 'Admissions for Nursery to Class 10 are now open. Apply online.', 'Admission', '2025-12-20')
  insertNotice.run('Annual Sports Day 2025', 'Sports day will be held on Jan 15, 2026. Parents are invited.', 'Event', '2025-12-15')
  insertNotice.run('Class 10 Pre-Board Exams', 'Pre-board examinations for Class 10 begin on Jan 10, 2026.', 'Exam', '2025-12-10')
  insertNotice.run('Winter Vacation', 'Winter vacation from Dec 25 to Jan 4. Classes resume on Jan 5, 2026.', 'Holiday', '2025-12-05')
}

if (db.prepare('SELECT COUNT(*) c FROM gallery').get().c === 0) {
  const insertGallery = db.prepare(
    'INSERT INTO gallery(title,category,src) VALUES (?,?,?)'
  )
  insertGallery.run('School Building', 'School Building', 'https://images.unsplash.com/photo-1541339907198-e08852cadf4b?auto=format&fit=crop&w=600&q=80')
  insertGallery.run('Smart Classroom', 'Classrooms', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80')
  insertGallery.run('Annual Function', 'Annual Function', 'https://images.unsplash.com/photo-1517375310723-5a26500307d1?auto=format&fit=crop&w=600&q=80')
  insertGallery.run('Sports Day', 'Sports', 'https://images.unsplash.com/photo-1579684347011-3e6e6986677d?auto=format&fit=crop&w=600&q=80')
}

// ---------- middleware ----------
const app = express()
app.use(cors())
app.use(express.json())

function auth(req, res, next) {
  const h = req.headers.authorization
  if (!h || !h.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing token' })
  try {
    req.user = jwt.verify(h.split(' ')[1], JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
}
function requireRole(...roles) {
  return (req, res, next) => (roles.includes(req.user.role) ? next() : res.status(403).json({ error: 'Forbidden' }))
}
// staff = admin or moderator
const requireStaff = requireRole('admin', 'moderator')
const requireAdmin = requireRole('admin')

// ---------- auth ----------
app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {}
  const row = db.prepare('SELECT * FROM users WHERE username = ? AND COALESCE(is_deleted,0) = 0').get(username)
  if (!row || !bcrypt.compareSync(password, row.password)) {
    return res.status(401).json({ error: 'Invalid credentials' })
  }
  const token = jwt.sign({ id: row.id, username: row.username, role: row.role }, JWT_SECRET, { expiresIn: '8h' })
  res.json({ token, user: { id: row.id, username: row.username, role: row.role } })
})

app.get('/api/me', auth, (req, res) => {
  const row = db.prepare('SELECT id, username, role, created_at FROM users WHERE id = ?').get(req.user.id)
  if (!row) return res.status(404).json({ error: 'Not found' })
  res.json(row)
})

// change own password (admin / moderator / student / parent)
app.post('/api/change-password', auth, (req, res) => {
  const { currentPassword, newPassword } = req.body || {}
  if (!currentPassword || !newPassword) return res.status(400).json({ error: 'Missing fields' })
  if (newPassword.length < 6) return res.status(400).json({ error: 'New password must be at least 6 characters' })
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id)
  if (!row || !bcrypt.compareSync(currentPassword, row.password)) {
    return res.status(400).json({ error: 'Current password is incorrect' })
  }
  db.prepare('UPDATE users SET password = ? WHERE id = ?').run(bcrypt.hashSync(newPassword, 10), req.user.id)
  res.json({ ok: true })
})

// ---------- admissions ----------
app.get('/api/admissions', auth, requireStaff, (req, res) => {
  res.json(db.prepare('SELECT * FROM admissions WHERE COALESCE(is_deleted,0)=0 ORDER BY created_at DESC').all())
})
app.post('/api/admissions', (req, res) => {
  const { student_name, dob, gender, class_applying, parent_name, contact, email, address } = req.body || {}
  if (!student_name || !class_applying || !contact) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  const info = db.prepare(
    'INSERT INTO admissions(student_name,dob,gender,class_applying,parent_name,contact,email,address) VALUES (?,?,?,?,?,?,?,?)'
  ).run(student_name, dob, gender, class_applying, parent_name, contact, email, address)
  res.status(201).json({ id: info.lastInsertRowid, status: 'Pending' })
})
app.put('/api/admissions/:id', auth, requireStaff, (req, res) => {
  const { status } = req.body || {}
  if (!status) return res.status(400).json({ error: 'Missing status' })
  db.prepare('UPDATE admissions SET status = ? WHERE id = ?').run(status, req.params.id)
  res.json(db.prepare('SELECT * FROM admissions WHERE id = ?').get(req.params.id))
})
// soft delete -> moves to trash (admin only)
app.delete('/api/admissions/:id', auth, requireAdmin, (req, res) => {
  db.prepare('UPDATE admissions SET is_deleted = 1 WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

// ---------- notices ----------
app.get('/api/notices', (req, res) => {
  res.json(db.prepare('SELECT * FROM notices WHERE COALESCE(is_deleted,0)=0 ORDER BY date DESC').all())
})
app.post('/api/notices', auth, requireStaff, (req, res) => {
  const { title, body, type, date } = req.body || {}
  if (!title || !body) return res.status(400).json({ error: 'Missing title/body' })
  const info = db.prepare('INSERT INTO notices(title,body,type,date) VALUES (?,?,?,?)').run(title, body, type || 'Announcement', date || new Date().toISOString().slice(0, 10))
  res.status(201).json({ id: info.lastInsertRowid })
})
app.put('/api/notices/:id', auth, requireStaff, (req, res) => {
  const { title, body, type, date } = req.body || {}
  db.prepare('UPDATE notices SET title=?, body=?, type=?, date=? WHERE id=?').run(title, body, type, date, req.params.id)
  res.json(db.prepare('SELECT * FROM notices WHERE id = ?').get(req.params.id))
})
app.delete('/api/notices/:id', auth, requireAdmin, (req, res) => {
  db.prepare('UPDATE notices SET is_deleted = 1 WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

// ---------- gallery ----------
app.get('/api/gallery', (req, res) => {
  res.json(db.prepare('SELECT * FROM gallery WHERE COALESCE(is_deleted,0)=0 ORDER BY uploaded_at DESC').all())
})
app.post('/api/gallery', auth, requireStaff, (req, res) => {
  const { title, category, src } = req.body || {}
  if (!title || !src) return res.status(400).json({ error: 'Missing title/src' })
  const info = db.prepare('INSERT INTO gallery(title,category,src) VALUES (?,?,?)').run(title, category || 'General', src)
  res.status(201).json({ id: info.lastInsertRowid })
})
app.put('/api/gallery/:id', auth, requireStaff, (req, res) => {
  const { title, category, src } = req.body || {}
  db.prepare('UPDATE gallery SET title=?, category=?, src=? WHERE id=?').run(title, category, src, req.params.id)
  res.json(db.prepare('SELECT * FROM gallery WHERE id = ?').get(req.params.id))
})
app.delete('/api/gallery/:id', auth, requireAdmin, (req, res) => {
  db.prepare('UPDATE gallery SET is_deleted = 1 WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

// ---------- school info ----------
app.get('/api/school', (req, res) => {
  res.json(db.prepare('SELECT * FROM school_info WHERE id = 1').get())
})
app.put('/api/school', auth, requireAdmin, (req, res) => {
  const fields = Object.keys(req.body).filter(k => k !== 'id').map(k => `${k} = ?`).join(', ')
  if (!fields) return res.status(400).json({ error: 'Nothing to update' })
  const values = [...Object.values(req.body).filter((_, i) => Object.keys(req.body)[i] !== 'id'), 1]
  db.prepare(`UPDATE school_info SET ${fields} WHERE id = ?`).run(...values)
  res.json(db.prepare('SELECT * FROM school_info WHERE id = 1').get())
})

// ---------- contact messages ----------
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body || {}
  if (!name || !email || !message) return res.status(400).json({ error: 'Missing fields' })
  db.prepare('INSERT INTO contact_messages(name,email,subject,message) VALUES (?,?,?,?)').run(name, email, subject, message)
  res.status(201).json({ ok: true })
})
app.get('/api/contact-messages', auth, requireStaff, (req, res) => {
  res.json(db.prepare('SELECT * FROM contact_messages WHERE COALESCE(is_deleted,0)=0 ORDER BY created_at DESC').all())
})
app.delete('/api/contact-messages/:id', auth, requireAdmin, (req, res) => {
  db.prepare('UPDATE contact_messages SET is_deleted = 1 WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

// ---------- attendance ----------
app.get('/api/attendance', auth, requireStaff, (req, res) => {
  res.json(db.prepare('SELECT * FROM attendance WHERE COALESCE(is_deleted,0)=0 ORDER BY date DESC').all())
})
app.post('/api/attendance', auth, requireStaff, (req, res) => {
  const { student_name, class: className, date, status } = req.body || {}
  if (!student_name || !className || !date || !status) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  const info = db.prepare('INSERT INTO attendance(student_name,class,date,status) VALUES (?,?,?,?)').run(student_name, className, date, status)
  res.status(201).json({ id: info.lastInsertRowid })
})
app.put('/api/attendance/:id', auth, requireStaff, (req, res) => {
  const { status } = req.body || {}
  if (!status) return res.status(400).json({ error: 'Missing status' })
  db.prepare('UPDATE attendance SET status = ? WHERE id = ?').run(status, req.params.id)
  res.json(db.prepare('SELECT * FROM attendance WHERE id = ?').get(req.params.id))
})
app.delete('/api/attendance/:id', auth, requireAdmin, (req, res) => {
  db.prepare('UPDATE attendance SET is_deleted = 1 WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

// ---------- users (students/parents/moderators) ----------
app.get('/api/users', auth, requireStaff, (req, res) => {
  res.json(db.prepare('SELECT id,username,role,created_at FROM users WHERE COALESCE(is_deleted,0)=0 ORDER BY created_at DESC').all())
})
app.post('/api/users', auth, requireAdmin, (req, res) => {
  const { username, password, role } = req.body || {}
  if (!username || !password || !role) return res.status(400).json({ error: 'Missing fields' })
  if (!['student','parent','moderator'].includes(role)) return res.status(400).json({ error: 'Invalid role' })
  try {
    const info = db.prepare('INSERT INTO users(username,password,role) VALUES (?,?,?)').run(username, bcrypt.hashSync(password, 10), role)
    res.status(201).json({ id: info.lastInsertRowid, username, role })
  } catch {
    res.status(400).json({ error: 'Username already exists' })
  }
})
app.delete('/api/users/:id', auth, requireAdmin, (req, res) => {
  const target = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id)
  if (target && target.role === 'admin') return res.status(403).json({ error: 'Cannot delete admin' })
  db.prepare('UPDATE users SET is_deleted = 1 WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

// ---------- trash / restore (admin only) ----------
app.get('/api/trash', auth, requireAdmin, (req, res) => {
  const users = db.prepare("SELECT id, username as title, role as category, 'users' as table_name, created_at FROM users WHERE is_deleted = 1").all()
  const notices = db.prepare("SELECT id, title, type as category, 'notices' as table_name, date as created_at FROM notices WHERE is_deleted = 1").all()
  const gallery = db.prepare("SELECT id, title, category, 'gallery' as table_name, uploaded_at as created_at FROM gallery WHERE is_deleted = 1").all()
  const admissions = db.prepare("SELECT id, student_name as title, class_applying as category, 'admissions' as table_name, created_at FROM admissions WHERE is_deleted = 1").all()
  const contacts = db.prepare("SELECT id, name as title, subject as category, 'contact_messages' as table_name, created_at FROM contact_messages WHERE is_deleted = 1").all()
  res.json([...users, ...notices, ...gallery, ...admissions, ...contacts])
})

app.post('/api/restore', auth, requireAdmin, (req, res) => {
  const { table_name, id } = req.body || {}
  if (!['users','notices','gallery','admissions','contact_messages'].includes(table_name) || !id) {
    return res.status(400).json({ error: 'Invalid parameters' })
  }
  db.prepare(`UPDATE ${table_name} SET is_deleted = 0 WHERE id = ?`).run(id)
  res.json({ ok: true })
})

app.delete('/api/permanent-delete', auth, requireAdmin, (req, res) => {
  const { table_name, id } = req.body || {}
  if (!['users','notices','gallery','admissions','contact_messages'].includes(table_name) || !id) {
    return res.status(400).json({ error: 'Invalid parameters' })
  }
  db.prepare(`DELETE FROM ${table_name} WHERE id = ?`).run(id)
  res.json({ ok: true })
})

// ---------- dashboard stats ----------
app.get('/api/stats', auth, requireStaff, (req, res) => {
  res.json({
    students: db.prepare("SELECT COUNT(*) c FROM users WHERE role='student'").get().c,
    teachers: 12,
    pending: db.prepare("SELECT COUNT(*) c FROM admissions WHERE status='Pending'").get().c,
    notices: db.prepare('SELECT COUNT(*) c FROM notices').get().c,
  })
})

// serve frontend in production
app.use(express.static(path.join(__dirname, '../dist')))
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Not found' })
  res.sendFile(path.join(__dirname, '../dist/index.html'))
})

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))