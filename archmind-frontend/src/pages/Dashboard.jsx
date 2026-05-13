import { useFetch } from '../hooks/useFetch'
import { dashboardAPI, projectsAPI } from '../services/api'
import { Card, CardHeader, ScorePill, Spinner, Badge } from '../components/UI'
import { RadialBarChart, RadialBar, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Folder, Code2, AlertTriangle, Users, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'

// ─── Hardcoded fallback (used when API not connected) ─────────────────────────
const MOCK_STATS = {
  score: 74, projects: 4, analyses: 38, violations: 7, developers: 9,
  score_breakdown: [
    { name: 'Separation', value: 62, fill: '#6C5CE7' },
    { name: 'Naming',     value: 88, fill: '#00b894' },
    { name: 'Dependency', value: 71, fill: '#fdcb6e' },
    { name: 'Complexity', value: 80, fill: '#00b894' },
  ],
  weekly: [
    { day: 'Mon', analyses: 4, violations: 3 },
    { day: 'Tue', analyses: 7, violations: 5 },
    { day: 'Wed', analyses: 6, violations: 2 },
    { day: 'Thu', analyses: 9, violations: 7 },
    { day: 'Fri', analyses: 5, violations: 1 },
    { day: 'Sat', analyses: 4, violations: 2 },
    { day: 'Sun', analyses: 3, violations: 1 },
  ],
}

const MOCK_ACTIVITY = [
  { id:1, type:'error',   title:'Business logic in controller', sub:'AdminPanel · OrderController.php',  time:'12m' },
  { id:2, type:'success', title:'Analysis passed — EcommerceCore', sub:'Score improved to 87 (+4)',       time:'2h'  },
  { id:3, type:'warning', title:'Circular dependency warning',  sub:'PaymentService · InvoiceModule',    time:'5h'  },
  { id:4, type:'info',    title:'New rule added by Admin',      sub:'No raw SQL in models',               time:'1d'  },
  { id:5, type:'success', title:'Violation resolved by TN',     sub:'Moved logic to ServiceLayer',        time:'1d'  },
]

const MOCK_PROJECTS = [
  { id:1, name:'EcommerceCore',  stack:'Laravel · React',     score:87, violations:1, members_count:3 },
  { id:2, name:'PaymentService', stack:'Node.js · PostgreSQL', score:61, violations:4, members_count:2 },
  { id:3, name:'AdminPanel',     stack:'React · Laravel',      score:44, violations:4, members_count:3 },
  { id:4, name:'NotifWorker',    stack:'Node.js · Redis',      score:91, violations:0, members_count:1 },
]

const DOT_COLORS = { error:'#e17055', success:'#00b894', warning:'#fdcb6e', info:'#a29bfe' }

export default function Dashboard() {
  const { data: statsData,    loading: sl } = useFetch(dashboardAPI.getStats)
  const { data: activityData, loading: al } = useFetch(dashboardAPI.getActivity)
  const { data: projectsData, loading: pl } = useFetch(projectsAPI.list)

  // Use real data if available, otherwise fallback to mock
  const stats    = statsData    || MOCK_STATS
  const activity = activityData?.data || MOCK_ACTIVITY
  const projects = projectsData?.data || MOCK_PROJECTS

  const statCards = [
    { label: 'Active Projects', value: stats.projects,  icon: Folder,        color: '#f0eeff', iconColor: '#6C5CE7', delta: '+1 this month', up: true },
    { label: 'Analyses Run',    value: stats.analyses,  icon: Code2,         color: '#e6f9f3', iconColor: '#00b894', delta: '+12 this week',  up: true },
    { label: 'Violations',      value: stats.violations,icon: AlertTriangle, color: '#ffeded', iconColor: '#e17055', delta: '−3 since last run', up: false },
    { label: 'Developers',      value: stats.developers,icon: Users,         color: '#e6f1fb', iconColor: '#185FA5', delta: '3 freelancers', up: null },
  ]

  return (
    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Score + breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 20, background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px 24px', alignItems: 'center' }}>
        {/* Donut */}
        <div style={{ position: 'relative', width: 90, height: 90 }}>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle cx="45" cy="45" r="36" fill="none" stroke="var(--surface2)" strokeWidth="7" />
            <circle
              cx="45" cy="45" r="36" fill="none"
              stroke="#6C5CE7" strokeWidth="7"
              strokeDasharray="226"
              strokeDashoffset={226 - (stats.score / 100) * 226}
              strokeLinecap="round"
              transform="rotate(-90 45 45)"
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#6C5CE7', fontFamily: 'var(--mono)', lineHeight: 1 }}>{stats.score}</div>
            <div style={{ fontSize: 8, color: 'var(--text3)', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', marginTop: 2 }}>Score</div>
          </div>
        </div>

        <div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>
            Architecture Health — {stats.score >= 80 ? '🟢 Excellent' : stats.score >= 65 ? '🟡 Good' : '🔴 Needs Work'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 14 }}>
            {stats.violations} violations across {stats.projects} active projects.
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {(stats.score_breakdown || MOCK_STATS.score_breakdown).map(item => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11 }}>
                <div style={{ width: 120, color: 'var(--text2)', flexShrink: 0 }}>{item.name}</div>
                <div style={{ flex: 1, height: 4, background: 'var(--surface2)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${item.value}%`, height: '100%', background: item.fill, borderRadius: 4, transition: 'width 1.2s ease' }} />
                </div>
                <div style={{ fontFamily: 'var(--mono)', fontWeight: 500, width: 26, textAlign: 'right', color: item.fill }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {statCards.map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', padding: '14px 16px' }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
              <s.icon size={14} color={s.iconColor} />
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'var(--mono)', lineHeight: 1 }}>{sl ? '…' : s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 3, fontWeight: 500 }}>{s.label}</div>
            {s.delta && (
              <div style={{ fontSize: 10, marginTop: 6, fontFamily: 'var(--mono)', fontWeight: 500, color: s.up === true ? '#00b894' : s.up === false ? '#e17055' : 'var(--text3)' }}>
                {s.up === true ? '↑' : s.up === false ? '↓' : ''} {s.delta}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Projects + Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 12 }}>
        {/* Projects table */}
        <Card>
          <CardHeader title="Projects" action={<Link to="/projects" style={{ color: 'var(--brand)', textDecoration: 'none', fontSize: 11, fontWeight: 500 }}>View all →</Link>} />
          {pl ? <div style={{ display: 'flex', justifyContent: 'center', padding: 32 }}><Spinner /></div> : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Project','Score','Violations','Devs',''].map(h => (
                    <th key={h} style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.6px', textTransform: 'uppercase', color: 'var(--text3)', padding: '8px 18px', textAlign: 'left', background: 'var(--surface2)', borderBottom: '0.5px solid var(--border)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {projects.slice(0,4).map(p => (
                  <tr key={p.id} style={{ cursor: 'pointer' }}>
                    <td style={{ padding: '11px 18px', borderBottom: '0.5px solid var(--border)' }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)', marginTop: 2 }}>{p.stack || p.tech_stack}</div>
                    </td>
                    <td style={{ padding: '11px 18px', borderBottom: '0.5px solid var(--border)' }}><ScorePill score={p.score || p.architecture_score || 0} /></td>
                    <td style={{ padding: '11px 18px', borderBottom: '0.5px solid var(--border)', fontSize: 12 }}>
                      <Badge color={p.violations === 0 ? 'success' : p.violations <= 2 ? 'warning' : 'danger'}>
                        {p.violations === 0 ? 'Clean' : `${p.violations} issues`}
                      </Badge>
                    </td>
                    <td style={{ padding: '11px 18px', borderBottom: '0.5px solid var(--border)', fontSize: 12, fontFamily: 'var(--mono)', color: 'var(--text2)' }}>{p.members_count || p.members?.length || 0}</td>
                    <td style={{ padding: '11px 18px', borderBottom: '0.5px solid var(--border)' }}>
                      <Link to={`/projects/${p.id}`} style={{ fontSize: 11, color: 'var(--brand)', textDecoration: 'none', fontWeight: 500 }}>View →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        {/* Activity feed */}
        <Card>
          <CardHeader title="Recent Activity" />
          <div>
            {al ? <div style={{ display: 'flex', justifyContent: 'center', padding: 32 }}><Spinner /></div> : activity.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: 10, padding: '10px 16px', borderBottom: '0.5px solid var(--border)', alignItems: 'flex-start' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: DOT_COLORS[item.type] || '#aaa', marginTop: 4, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.4 }}>{item.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{item.sub || item.description}</div>
                </div>
                <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)', marginTop: 2, whiteSpace: 'nowrap' }}>{item.time || item.created_at}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Weekly chart */}
      <Card>
        <CardHeader title="Weekly Activity" />
        <div style={{ padding: '16px 18px 8px' }}>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={stats.weekly || MOCK_STATS.weekly} barSize={14} barGap={4}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--text3)', fontFamily: 'var(--display)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text3)', fontFamily: 'var(--display)' }} axisLine={false} tickLine={false} width={24} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 8, fontSize: 12, fontFamily: 'var(--display)' }} />
              <Bar dataKey="analyses"  fill="#6C5CE7" radius={[4,4,0,0]} name="Analyses" />
              <Bar dataKey="violations" fill="#e17055" radius={[4,4,0,0]} name="Violations" />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text2)' }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: '#6C5CE7' }} /> Analyses
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text2)' }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: '#e17055' }} /> Violations
            </div>
          </div>
        </div>
      </Card>

    </div>
  )
}
