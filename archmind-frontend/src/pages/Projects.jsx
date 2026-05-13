import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useFetch, useMutation } from '../hooks/useFetch'
import { projectsAPI } from '../services/api'
import { Card, CardHeader, ScorePill, Badge, Button, Modal, Input, Textarea, Spinner, Empty } from '../components/UI'
import { Plus, Folder, Users, Clock } from 'lucide-react'

export default function Projects() {
  const { data, loading, error, refetch } = useFetch(projectsAPI.list)
  const createMutation = useMutation(projectsAPI.create)
  const deleteMutation = useMutation(projectsAPI.delete)

  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', tech_stack: '' })
  const [formError, setFormError] = useState('')

  const projects = data?.data || []

  async function handleCreate(e) {
    e.preventDefault()
    setFormError('')
    try {
      await createMutation.mutate(form)
      setShowModal(false)
      setForm({ name: '', description: '', tech_stack: '' })
      refetch()
    } catch (e) {
      setFormError(e.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this project?')) return
    await deleteMutation.mutate(id)
    refetch()
  }

  return (
    <div style={{ padding: '20px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 600 }}>Projects</h1>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{projects.length} active projects</p>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <Plus size={13} /> New Project
        </Button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 64 }}><Spinner size={28} /></div>
      ) : error ? (
        <div style={{ color: 'var(--danger)', fontSize: 13, padding: 24 }}>Failed to load projects: {error}</div>
      ) : projects.length === 0 ? (
        <Empty icon="📁" message="No projects yet — create your first one" />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
          {projects.map(p => (
            <Card key={p.id}>
              <div style={{ padding: '16px 18px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--brand-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Folder size={15} color="var(--brand)" />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)', marginTop: 1 }}>{p.tech_stack}</div>
                    </div>
                  </div>
                  <ScorePill score={p.architecture_score || p.score || 0} />
                </div>

                {p.description && (
                  <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5, marginBottom: 12 }}>{p.description}</p>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text3)' }}>
                    <Users size={11} /> {p.members_count || 0} devs
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text3)' }}>
                    <Clock size={11} /> {p.last_analysis || 'No analysis yet'}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                  {(p.violations_count || 0) === 0
                    ? <Badge color="success">✓ Clean</Badge>
                    : <Badge color="danger">{p.violations_count} violations</Badge>
                  }
                </div>

                <div style={{ display: 'flex', gap: 6, borderTop: '0.5px solid var(--border)', paddingTop: 12 }}>
                  <Link
                    to={`/projects/${p.id}`}
                    style={{ flex: 1, textAlign: 'center', padding: '6px', borderRadius: 7, background: 'var(--brand-bg)', color: 'var(--brand)', fontSize: 12, fontWeight: 500, textDecoration: 'none' }}
                  >
                    Open →
                  </Link>
                  <Link
                    to={`/projects/${p.id}/analyse`}
                    style={{ flex: 1, textAlign: 'center', padding: '6px', borderRadius: 7, background: 'var(--surface2)', color: 'var(--text2)', fontSize: 12, fontWeight: 500, textDecoration: 'none' }}
                  >
                    Analyse
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id)}
                    style={{ padding: '6px 10px', borderRadius: 7, background: 'none', border: '0.5px solid var(--border)', color: 'var(--text3)', fontSize: 12, cursor: 'pointer' }}
                  >
                    ×
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Project">
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {formError && (
            <div style={{ background: '#ffeded', color: '#a32d2d', borderRadius: 7, padding: '8px 12px', fontSize: 12 }}>
              {formError}
            </div>
          )}
          <Input
            label="Project name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="e.g. EcommerceCore"
            required
          />
          <Input
            label="Tech stack"
            value={form.tech_stack}
            onChange={e => setForm(f => ({ ...f, tech_stack: e.target.value }))}
            placeholder="e.g. Laravel · React"
          />
          <Textarea
            label="Description (optional)"
            value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            placeholder="What is this project about?"
          />
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 4 }}>
            <Button onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={createMutation.loading}>
              {createMutation.loading ? 'Creating…' : 'Create Project'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
