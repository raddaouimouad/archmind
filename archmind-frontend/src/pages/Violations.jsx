import { useFetch } from '../hooks/useFetch'
import { analysesAPI } from '../services/api'
import { Card, Badge, Spinner, Empty } from '../components/UI'
import { AlertCircle, AlertTriangle } from 'lucide-react'

export default function Violations() {
  const { data, loading } = useFetch(() => analysesAPI.history())
  const history = data?.data || []

  // Flatten all violations from history
  const allViolations = history.flatMap(a =>
    (a.violations || []).map(v => ({ ...v, filename: a.filename, analysis_id: a.id, created_at: a.created_at }))
  )

  return (
    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h1 style={{ fontSize: 18, fontWeight: 600 }}>Violations</h1>
        <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>All open architecture violations across projects</p>
      </div>
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 64 }}><Spinner size={28} /></div>
      ) : allViolations.length === 0 ? (
        <Empty icon="✅" message="No violations found — your codebase is clean!" />
      ) : (
        <Card>
          {allViolations.map((v, i) => {
            const isError = v.severity === 'error'
            return (
              <div key={i} style={{ display: 'flex', gap: 12, padding: '13px 18px', borderBottom: i < allViolations.length - 1 ? '0.5px solid var(--border)' : 'none', alignItems: 'flex-start' }}>
                {isError
                  ? <AlertCircle size={15} color="var(--danger)" style={{ marginTop: 2, flexShrink: 0 }} />
                  : <AlertTriangle size={15} color="#d4a017" style={{ marginTop: 2, flexShrink: 0 }} />
                }
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{v.title || v.rule}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>{v.filename} {v.line ? `· Line ${v.line}` : ''}</div>
                  {v.suggestion && (
                    <div style={{ marginTop: 6, fontSize: 11, color: 'var(--brand)', fontFamily: 'var(--mono)' }}>
                      💡 {v.suggestion}
                    </div>
                  )}
                </div>
                <Badge color={isError ? 'danger' : 'warning'}>{v.severity || 'warning'}</Badge>
              </div>
            )
          })}
        </Card>
      )}
    </div>
  )
}
