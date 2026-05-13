import { useState } from 'react'
import { useFetch, useMutation } from '../hooks/useFetch'
import { rulesAPI, projectsAPI } from '../services/api'
import { Card, CardHeader, Badge, Button, Modal, Input, Spinner, Empty } from '../components/UI'
import { Plus, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'

const RULE_TYPES = [
  { value: 'no_business_logic_in_controller', label: 'No business logic in controller' },
  { value: 'no_raw_query_in_model',           label: 'No raw SQL in models'            },
  { value: 'service_layer_required',          label: 'Service layer required'          },
  { value: 'naming_convention',               label: 'Naming convention'               },
  { value: 'no_circular_dependency',          label: 'No circular dependencies'        },
  { value: 'custom',                          label: 'Custom rule'                     },
]

export default function Rules() {
  const { data: pData }           = useFetch(projectsAPI.list)
  const [projectId, setProjectId] = useState('')

  const { data, loading, refetch } = useFetch(
    () => projectId ? rulesAPI.list(projectId) : Promise.resolve({ data: { data: [] } }),
    [projectId]
  )

  const createMutation = useMutation((pid, body) => rulesAPI.create(pid, body))
  const deleteMutation = useMutation(rulesAPI.delete)
  const updateMutation = useMutation(rulesAPI.update)

  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', type: 'custom', description: '', severity: 'warning' })

  const projects = pData?.data || []
  const rules    = data?.data?.data || data?.data || []

  async function handleCreate(e) {
    e.preventDefault()
    await createMutation.mutate(projectId, form)
    setShowModal(false)
    setForm({ name: '', type: 'custom', description: '', severity: 'warning' })
    refetch()
  }

  async function handleDelete(id) {
    if (!confirm('Delete this rule?')) return
    await deleteMutation.mutate(id)
    refetch()
  }

  async function toggleActive(rule) {
    await updateMutation.mutate(rule.id, { ...rule, is_active: !rule.is_active })
    refetch()
  }

  return (
    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 600 }}>Architecture Rules</h1>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>Define what good architecture looks like for each project</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <select
            value={projectId}
            onChange={e => setProjectId(e.target.value)}
            style={{ padding: '7px 12px', borderRadius: 8, border: '0.5px solid var(--border2)', background: 'var(--surface)', color: 'var(--text)', fontSize: 12, fontFamily: 'var(--display)' }}
          >
            <option value="">Select project…</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <Button variant="primary" onClick={() => setShowModal(true)} disabled={!projectId}>
            <Plus size={13} /> Add Rule
          </Button>
        </div>
      </div>

      {!projectId ? (
        <Empty icon="⚙️" message="Select a project to manage its rules" />
      ) : loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 64 }}><Spinner size={28} /></div>
      ) : rules.length === 0 ? (
        <Empty icon="📋" message="No rules defined — add your first architecture rule" />
      ) : (
        <Card>
          {rules.map((rule, i) => (
            <div key={rule.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '13px 18px',
              borderBottom: i < rules.length - 1 ? '0.5px solid var(--border)' : 'none',
              opacity: rule.is_active ? 1 : 0.5,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{rule.name}</div>
                {rule.description && (
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{rule.description}</div>
                )}
              </div>
              <Badge color={rule.severity === 'error' ? 'danger' : rule.severity === 'warning' ? 'warning' : 'default'}>
                {rule.severity || 'warning'}
              </Badge>
              <badge style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>{rule.type}</badge>
              <button
                onClick={() => toggleActive(rule)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: rule.is_active ? 'var(--brand)' : 'var(--text3)', display: 'flex', alignItems: 'center' }}
                title={rule.is_active ? 'Deactivate' : 'Activate'}
              >
                {rule.is_active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
              </button>
              <button
                onClick={() => handleDelete(rule.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', display: 'flex', alignItems: 'center', padding: 4, borderRadius: 5 }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </Card>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Rule">
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Input
            label="Rule name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="e.g. No business logic in controllers"
            required
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>Rule type</label>
            <select
              value={form.type}
              onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
              style={{ padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--border2)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13, fontFamily: 'var(--display)' }}
            >
              {RULE_TYPES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>Severity</label>
            <select
              value={form.severity}
              onChange={e => setForm(f => ({ ...f, severity: e.target.value }))}
              style={{ padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--border2)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13, fontFamily: 'var(--display)' }}
            >
              <option value="warning">Warning</option>
              <option value="error">Error</option>
              <option value="info">Info</option>
            </select>
          </div>

          <Input
            label="Description (optional)"
            value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            placeholder="Explain why this rule matters"
          />

          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 4 }}>
            <Button onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={createMutation.loading}>
              {createMutation.loading ? 'Creating…' : 'Create Rule'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
