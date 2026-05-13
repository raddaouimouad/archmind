import { useState } from 'react'
import { useFetch, useMutation } from '../hooks/useFetch'
import { usersAPI } from '../services/api'
import { Card, Badge, Button, Modal, Input, Spinner, Empty } from '../components/UI'
import { Plus, User } from 'lucide-react'

export default function Developers() {
  const { data, loading, refetch } = useFetch(usersAPI.list)
  const inviteMutation = useMutation(usersAPI.invite)

  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ email: '', role: 'developer', name: '' })

  const users = data?.data || []

  async function handleInvite(e) {
    e.preventDefault()
    await inviteMutation.mutate(form)
    setShowModal(false)
    setForm({ email: '', role: 'developer', name: '' })
    refetch()
  }

  return (
    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 600 }}>Developers</h1>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{users.length} team members</p>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <Plus size={13} /> Invite Developer
        </Button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 64 }}><Spinner size={28} /></div>
      ) : users.length === 0 ? (
        <Empty icon="👥" message="No developers yet — invite your team" />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
          {users.map(u => {
            const initials = u.name?.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase() || 'U'
            const colors   = ['#6C5CE7','#00b894','#e17055','#185FA5','#fdcb6e']
            const color    = colors[u.id % colors.length] || '#6C5CE7'
            return (
              <Card key={u.id} style={{ padding: '16px 18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: color, color: '#fff', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{u.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{u.email}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Badge color={u.role === 'admin' ? 'purple' : 'default'}>{u.role}</Badge>
                  {u.projects_count !== undefined && (
                    <Badge color="default">{u.projects_count} projects</Badge>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Invite Developer">
        <form onSubmit={handleInvite} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Input
            label="Full name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="Ahmed Benali"
            required
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            placeholder="dev@company.com"
            required
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)' }}>Role</label>
            <select
              value={form.role}
              onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
              style={{ padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--border2)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13, fontFamily: 'var(--display)' }}
            >
              <option value="developer">Developer</option>
              <option value="freelancer">Freelancer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 4 }}>
            <Button onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={inviteMutation.loading}>
              {inviteMutation.loading ? 'Inviting…' : 'Send Invite'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
