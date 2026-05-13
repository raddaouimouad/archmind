import { useState } from 'react'
import { useFetch, useMutation } from '../hooks/useFetch'
import { analysesAPI, projectsAPI } from '../services/api'
import { Card, CardHeader, Badge, Button, Spinner, Empty } from '../components/UI'
import { Play, AlertCircle, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

const SEVERITY_CONFIG = {
  error:   { icon: AlertCircle,   color: '#e17055', bg: '#ffeded', label: 'Error'   },
  warning: { icon: AlertTriangle, color: '#d4a017', bg: '#fff7e0', label: 'Warning' },
  info:    { icon: CheckCircle,   color: '#6C5CE7', bg: '#f0eeff', label: 'Info'    },
}

export default function Analyses() {
  const { data: projectsData } = useFetch(projectsAPI.list)
  const { data: historyData, loading: hl, refetch } = useFetch(analysesAPI.history)

  const [selectedProject, setSelectedProject] = useState('')
  const [code, setCode] = useState('')
  const [filename, setFilename] = useState('Controller.php')
  const [result, setResult] = useState(null)

  const runMutation = useMutation((pId, body) => analysesAPI.run(pId, body))

  const projects = projectsData?.data || []
  const history  = historyData?.data  || []

  async function handleRun() {
    if (!selectedProject || !code.trim()) return
    const res = await runMutation.mutate(selectedProject, { code, filename })
    setResult(res)
    refetch()
  }

  return (
    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h1 style={{ fontSize: 18, fontWeight: 600 }}>Code Analysis</h1>
        <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>Paste code and run it against your project's architecture rules</p>
      </div>

      {/* Submit panel */}
      <Card>
        <CardHeader title="New Analysis" />
        <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {/* Project select */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>Project</label>
              <select
                value={selectedProject}
                onChange={e => setSelectedProject(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--border2)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13, fontFamily: 'var(--display)' }}
              >
                <option value="">Select project…</option>
                {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            {/* Filename */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>Filename</label>
              <input
                value={filename}
                onChange={e => setFilename(e.target.value)}
                placeholder="e.g. OrderController.php"
                style={{ padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--border2)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13, fontFamily: 'var(--mono)' }}
              />
            </div>
          </div>

          {/* Code editor */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>Code to analyse</label>
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              placeholder={"<?php\n\nclass OrderController extends Controller {\n    public function store(Request $request) {\n        // paste your code here\n    }\n}"}
              style={{
                padding: '12px 14px', borderRadius: 8,
                border: '0.5px solid var(--border2)',
                background: '#0d0d0d', color: '#e0e0e0',
                fontSize: 13, fontFamily: 'var(--mono)',
                minHeight: 200, resize: 'vertical',
                lineHeight: 1.6,
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Button
              variant="primary"
              onClick={handleRun}
              disabled={!selectedProject || !code.trim() || runMutation.loading}
            >
              {runMutation.loading ? <><Spinner size={14} /> Analysing…</> : <><Play size={13} /> Run Analysis</>}
            </Button>
            {runMutation.error && (
              <span style={{ fontSize: 12, color: 'var(--danger)' }}>{runMutation.error}</span>
            )}
          </div>
        </div>
      </Card>

      {/* Result */}
      {result && <AnalysisResult result={result} />}

      {/* History */}
      <Card>
        <CardHeader title="Analysis History" />
        {hl ? <div style={{ display:'flex', justifyContent:'center', padding:32 }}><Spinner /></div>
          : history.length === 0 ? <Empty icon="🔍" message="No analyses yet" />
          : history.map(h => <HistoryRow key={h.id} item={h} />)
        }
      </Card>
    </div>
  )
}

function AnalysisResult({ result }) {
  const violations = result.violations || result.issues || []
  const score      = result.score || result.architecture_score || 0

  return (
    <Card>
      <div style={{ padding: '14px 18px', borderBottom: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface2)' }}>
        <div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 500 }}>{result.filename || 'analysis'}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{violations.length} issue{violations.length !== 1 ? 's' : ''} found</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 11, color: 'var(--text2)' }}>Score:</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 700, color: score >= 80 ? '#00b894' : score >= 60 ? '#d4a017' : '#e17055' }}>{score}</div>
        </div>
      </div>

      {violations.length === 0 ? (
        <div style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 10, color: '#00b894', fontSize: 13 }}>
          <CheckCircle size={18} /> No violations — code follows architecture rules!
        </div>
      ) : (
        violations.map((v, i) => {
          const cfg = SEVERITY_CONFIG[v.severity || v.type] || SEVERITY_CONFIG.warning
          return (
            <div key={i} style={{ display: 'flex', gap: 12, padding: '14px 18px', borderBottom: '0.5px solid var(--border)', alignItems: 'flex-start' }}>
              <cfg.icon size={16} color={cfg.color} style={{ marginTop: 1, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: cfg.color, marginBottom: 4 }}>
                  {v.title || v.rule || 'Violation'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{v.message || v.description}</div>
                {v.suggestion && (
                  <div style={{ marginTop: 8, padding: '7px 10px', background: 'var(--surface2)', borderRadius: 7, fontSize: 11, color: 'var(--text2)', fontFamily: 'var(--mono)', borderLeft: '2px solid var(--brand)' }}>
                    💡 {v.suggestion}
                  </div>
                )}
                {v.line && (
                  <div style={{ marginTop: 5, fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>Line {v.line}</div>
                )}
              </div>
            </div>
          )
        })
      )}
    </Card>
  )
}

function HistoryRow({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <div
        onClick={() => setOpen(o => !o)}
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 18px', borderBottom: '0.5px solid var(--border)', cursor: 'pointer' }}
      >
        <div style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 500, flex: 1 }}>{item.filename}</div>
        <Badge color={item.violations_count === 0 ? 'success' : 'danger'}>{item.violations_count === 0 ? 'Passed' : `${item.violations_count} issues`}</Badge>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 700, color: item.score >= 80 ? '#00b894' : item.score >= 60 ? '#d4a017' : '#e17055' }}>{item.score}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text3)' }}>
          <Clock size={10} /> {item.created_at}
        </div>
        <span style={{ fontSize: 12, color: 'var(--text3)' }}>{open ? '▲' : '▼'}</span>
      </div>
      {open && item.violations?.length > 0 && (
        <div style={{ background: 'var(--surface2)', padding: '10px 18px', borderBottom: '0.5px solid var(--border)' }}>
          {item.violations.map((v, i) => (
            <div key={i} style={{ fontSize: 12, color: 'var(--text2)', padding: '4px 0', display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ color: v.severity === 'error' ? 'var(--danger)' : 'var(--warning)' }}>●</span>
              {v.title || v.message}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
