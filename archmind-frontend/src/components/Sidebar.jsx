import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, Folder, Code2, BarChart2,
  AlertTriangle, Users, Settings, LogOut, Cpu
} from 'lucide-react'

const NAV = [
  { label: 'Overview', items: [
    { to: '/',         icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/projects', icon: Folder,          label: 'Projects',   badge: null },
  ]},
  { label: 'Quality', items: [
    { to: '/analyses', icon: Code2,          label: 'Analyses' },
    { to: '/reports',  icon: BarChart2,      label: 'Reports' },
    { to: '/violations',icon: AlertTriangle, label: 'Violations', badge: '7', badgeColor: '#e17055' },
  ]},
  { label: 'Team', items: [
    { to: '/developers', icon: Users,    label: 'Developers' },
    { to: '/rules',      icon: Settings, label: 'Rules' },
  ]},
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() || 'U'

  return (
    <aside style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logo}>
        <div style={styles.logoIcon}>
          <Cpu size={16} color="#fff" />
        </div>
        <div>
          <div style={styles.logoName}>ArchMind</div>
          <div style={styles.logoSub}>AI Platform</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={styles.nav}>
        {NAV.map((section) => (
          <div key={section.label}>
            <div style={styles.sectionLabel}>{section.label}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                style={({ isActive }) => ({
                  ...styles.navItem,
                  ...(isActive ? styles.navItemActive : {}),
                })}
              >
                <item.icon size={15} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && (
                  <span style={{ ...styles.badge, background: item.badgeColor || '#6C5CE7' }}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.userRow}>
          <div style={styles.avatar}>{initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={styles.userName}>{user?.name || 'User'}</div>
            <div style={styles.userRole}>{user?.role || 'admin'}</div>
          </div>
          <button style={styles.logoutBtn} onClick={handleLogout} title="Logout">
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  )
}

const styles = {
  sidebar: {
    width: 'var(--sidebar-w)',
    background: 'var(--surface)',
    borderRight: '0.5px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    position: 'sticky',
    top: 0,
    height: '100vh',
    flexShrink: 0,
  },
  logo: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '18px 16px 14px',
    borderBottom: '0.5px solid var(--border)',
  },
  logoIcon: {
    width: 28, height: 28,
    background: 'var(--brand)',
    borderRadius: 7,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  logoName: { fontSize: 14, fontWeight: 700, letterSpacing: '-0.3px', lineHeight: 1 },
  logoSub:  { fontSize: 9, color: 'var(--text3)', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', marginTop: 2 },
  nav: { padding: '10px 8px', flex: 1, overflowY: 'auto' },
  sectionLabel: {
    fontSize: 9, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase',
    color: 'var(--text3)', padding: '14px 8px 5px',
  },
  navItem: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '7px 8px', borderRadius: 8,
    fontSize: 13, fontWeight: 500,
    color: 'var(--text2)',
    textDecoration: 'none',
    marginBottom: 1,
  },
  navItemActive: {
    background: 'var(--brand-bg)',
    color: 'var(--brand)',
  },
  badge: {
    fontSize: 10, fontWeight: 700, color: '#fff',
    padding: '1px 6px', borderRadius: 20, fontFamily: 'var(--mono)',
  },
  footer: {
    padding: '10px 8px 14px',
    borderTop: '0.5px solid var(--border)',
  },
  userRow: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '6px 8px', borderRadius: 8,
  },
  avatar: {
    width: 28, height: 28, borderRadius: '50%',
    background: 'var(--brand)', color: '#fff',
    fontSize: 11, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  userName: { fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  userRole: { fontSize: 10, color: 'var(--text3)', textTransform: 'capitalize' },
  logoutBtn: {
    background: 'none', border: 'none', color: 'var(--text3)',
    padding: 4, borderRadius: 6, display: 'flex', alignItems: 'center',
  },
}
