// ─── Card ──────────────────────────────────────────────────────────────────────
export function Card({ children, style }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden',
      ...style,
    }}>
      {children}
    </div>
  )
}

export function CardHeader({ title, action }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 18px 12px',
      borderBottom: '0.5px solid var(--border)',
    }}>
      <div style={{ fontSize: 13, fontWeight: 600 }}>{title}</div>
      {action && <div style={{ fontSize: 11, color: 'var(--brand)', cursor: 'pointer', fontWeight: 500 }}>{action}</div>}
    </div>
  )
}

// ─── Button ───────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'default', size = 'md', onClick, disabled, style, type = 'button' }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    border: '0.5px solid var(--border2)',
    background: 'var(--surface)',
    color: 'var(--text)',
    fontFamily: 'var(--display)',
    fontWeight: 500,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.15s',
    padding: size === 'sm' ? '5px 10px' : '7px 14px',
    fontSize: size === 'sm' ? 11 : 12,
    borderRadius: 8,
  }
  const variants = {
    primary: { background: 'var(--brand)', color: '#fff', border: '0.5px solid var(--brand)' },
    danger:  { background: 'var(--danger)', color: '#fff', border: '0.5px solid var(--danger)' },
    ghost:   { background: 'transparent', border: '0.5px solid transparent' },
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...(variants[variant] || {}), ...style }}
    >
      {children}
    </button>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({ children, color = 'default' }) {
  const colors = {
    default: { bg: 'var(--surface2)', text: 'var(--text2)' },
    success: { bg: '#e6f9f3', text: '#007b5e' },
    warning: { bg: '#fff7e0', text: '#7a5a00' },
    danger:  { bg: '#ffeded', text: '#a32d2d' },
    purple:  { bg: 'var(--brand-bg)', text: 'var(--brand)' },
  }
  const c = colors[color] || colors.default
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px', borderRadius: 20,
      fontSize: 10, fontWeight: 600,
      background: c.bg, color: c.text,
    }}>
      {children}
    </span>
  )
}

// ─── ScorePill ────────────────────────────────────────────────────────────────
export function ScorePill({ score }) {
  const color = score >= 80 ? 'success' : score >= 60 ? 'warning' : 'danger'
  return <Badge color={color}>{score}</Badge>
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 20 }) {
  return (
    <div style={{
      width: size, height: size,
      border: '2px solid var(--border2)',
      borderTopColor: 'var(--brand)',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
    }} />
  )
}

// ─── Empty state ──────────────────────────────────────────────────────────────
export function Empty({ icon, message }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '48px 24px', gap: 10, color: 'var(--text3)',
    }}>
      <div style={{ fontSize: 32 }}>{icon || '📂'}</div>
      <div style={{ fontSize: 13 }}>{message || 'No data yet'}</div>
    </div>
  )
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, error, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>{label}</label>}
      <input
        style={{
          padding: '8px 12px', borderRadius: 8,
          border: `0.5px solid ${error ? 'var(--danger)' : 'var(--border2)'}`,
          background: 'var(--surface)', color: 'var(--text)',
          fontSize: 13, fontFamily: 'var(--display)',
          outline: 'none',
        }}
        {...props}
      />
      {error && <span style={{ fontSize: 11, color: 'var(--danger)' }}>{error}</span>}
    </div>
  )
}

// ─── Textarea ─────────────────────────────────────────────────────────────────
export function Textarea({ label, error, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>{label}</label>}
      <textarea
        style={{
          padding: '8px 12px', borderRadius: 8,
          border: `0.5px solid ${error ? 'var(--danger)' : 'var(--border2)'}`,
          background: 'var(--surface)', color: 'var(--text)',
          fontSize: 13, fontFamily: 'var(--mono)',
          outline: 'none', resize: 'vertical', minHeight: 120,
        }}
        {...props}
      />
      {error && <span style={{ fontSize: 11, color: 'var(--danger)' }}>{error}</span>}
    </div>
  )
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--surface)',
          borderRadius: 'var(--radius)',
          border: '0.5px solid var(--border)',
          width: '100%', maxWidth: 480,
          padding: '20px 24px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{title}</div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--text2)', fontSize: 18, cursor: 'pointer' }}
          >×</button>
        </div>
        {children}
      </div>
    </div>
  )
}
