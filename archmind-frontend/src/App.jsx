import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Analyses from './pages/Analyses'
import Rules from './pages/Rules'
import Violations from './pages/Violations'
import Developers from './pages/Developers'
import { Spinner } from './components/UI'

// ─── Layout shell ─────────────────────────────────────────────────────────────
function AppLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}>
        {/* Topbar */}
        <PageTopbar />
        <Outlet />
      </main>
    </div>
  )
}

function PageTopbar() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 24px',
      background: 'var(--surface)',
      borderBottom: '0.5px solid var(--border)',
      position: 'sticky', top: 0, zIndex: 10,
    }}>
      <div>
        <PageTitle />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text3)' }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00b894' }} />
        API Connected
      </div>
    </div>
  )
}

function PageTitle() {
  const path = window.location.pathname
  const titles = {
    '/':            { title: 'Dashboard',  sub: 'Architecture Overview' },
    '/projects':    { title: 'Projects',   sub: 'Manage your codebase projects' },
    '/analyses':    { title: 'Analyses',   sub: 'Run and review code analyses' },
    '/reports':     { title: 'Reports',    sub: 'Architecture quality reports' },
    '/violations':  { title: 'Violations', sub: 'Open architecture issues' },
    '/developers':  { title: 'Developers', sub: 'Team members and freelancers' },
    '/rules':       { title: 'Rules',      sub: 'Architecture governance rules' },
  }
  const info = titles[path] || { title: 'ArchMind', sub: '' }
  return (
    <div>
      <div style={{ fontSize: 15, fontWeight: 600 }}>{info.title}</div>
      <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>{info.sub}</div>
    </div>
  )
}

// ─── Route guards ─────────────────────────────────────────────────────────────
function RequireAuth() {
  const { user, loading } = useAuth()
  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <Spinner size={32} />
    </div>
  )
  return user ? <Outlet /> : <Navigate to="/login" replace />
}

function RedirectIfAuth() {
  const { user, loading } = useAuth()
  if (loading) return null
  return user ? <Navigate to="/" replace /> : <Outlet />
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route element={<RedirectIfAuth />}>
            <Route path="/login" element={<Login />} />
          </Route>

          {/* Protected */}
          <Route element={<RequireAuth />}>
            <Route element={<AppLayout />}>
              <Route path="/"            element={<Dashboard />} />
              <Route path="/projects"    element={<Projects />} />
              <Route path="/analyses"    element={<Analyses />} />
              <Route path="/violations"  element={<Violations />} />
              <Route path="/developers"  element={<Developers />} />
              <Route path="/rules"       element={<Rules />} />
              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
