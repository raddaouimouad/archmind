import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Cpu } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [form, setForm]   = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoRow}>
          <div style={styles.logoIcon}><Cpu size={18} color="#fff" /></div>
          <div>
            <div style={styles.logoName}>ArchMind AI</div>
            <div style={styles.logoSub}>Architecture Governance Platform</div>
          </div>
        </div>

        <h1 style={styles.title}>Sign in</h1>
        <p style={styles.subtitle}>Welcome back — enter your credentials to continue.</p>

        {error && (
          <div style={styles.errorBox}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="admin@company.com"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              placeholder="••••••••"
              required
              style={styles.input}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Signing in…' : 'Sign in →'}
          </button>
        </form>

        {/* Demo hint */}
        <div style={styles.demoHint}>
          <span style={{ color: 'var(--text3)' }}>Demo: </span>
          <code style={{ fontSize: 11 }}>admin@demo.com</code>
          <span style={{ color: 'var(--text3)' }}> / </span>
          <code style={{ fontSize: 11 }}>password</code>
        </div>
      </div>
    </div>
  )
}

const styles = {
  bg: {
    minHeight: '100vh',
    background: 'var(--bg)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 24,
  },
  card: {
    background: 'var(--surface)',
    border: '0.5px solid var(--border)',
    borderRadius: 16,
    padding: '32px 36px',
    width: '100%', maxWidth: 400,
  },
  logoRow: {
    display: 'flex', alignItems: 'center', gap: 10,
    marginBottom: 28,
  },
  logoIcon: {
    width: 36, height: 36, borderRadius: 9,
    background: '#6C5CE7',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  logoName: { fontSize: 15, fontWeight: 700, letterSpacing: '-0.3px' },
  logoSub:  { fontSize: 10, color: 'var(--text3)', marginTop: 1 },
  title: { fontSize: 20, fontWeight: 700, letterSpacing: '-0.4px', marginBottom: 6 },
  subtitle: { fontSize: 13, color: 'var(--text2)', marginBottom: 24 },
  errorBox: {
    background: '#ffeded', color: '#a32d2d',
    border: '0.5px solid #f09595',
    borderRadius: 8, padding: '10px 14px',
    fontSize: 13, marginBottom: 16,
  },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 5 },
  label: { fontSize: 12, fontWeight: 500, color: 'var(--text2)' },
  input: {
    padding: '9px 12px', borderRadius: 8,
    border: '0.5px solid var(--border2)',
    background: 'var(--surface)', color: 'var(--text)',
    fontSize: 13, fontFamily: 'var(--display)',
    outline: 'none',
  },
  btn: {
    marginTop: 4,
    padding: '10px 16px', borderRadius: 9,
    background: '#6C5CE7', color: '#fff',
    border: 'none', fontSize: 13, fontWeight: 600,
    cursor: 'pointer', letterSpacing: '-0.2px',
  },
  demoHint: {
    marginTop: 20, textAlign: 'center',
    fontSize: 12, color: 'var(--text2)',
    fontFamily: 'var(--mono)',
  },
}
