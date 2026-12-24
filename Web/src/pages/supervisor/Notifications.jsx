import { useState } from 'react'
import { useStore } from '../../hooks/useStore'
import { day, newId } from '../../api/hew.api'
import FormModal from '../../components/supervisor/FormModal'

const types = ['Task', 'Appointment', 'Referral', 'Attendance', 'Sync', 'Announcement']

export default function Notifications() {
  const { store, update, upsert } = useStore()
  const [type, setType] = useState('')
  const [open, setOpen] = useState(false)
  const rows = store.notifications.filter((n) => !type || n.type === type)

  return (
    <div>
      <div className="page-head">
        <h1>Notifications</h1>
        <button className="btn btn-primary" onClick={() => setOpen(true)}>Send announcement</button>
      </div>
      <div className="toolbar">
        <select aria-label="Category" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All categories</option>
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
        <button className="btn btn-secondary" onClick={() => update({ notifications: store.notifications.map((n) => ({ ...n, read: true })) })}>Mark all as read</button>
      </div>
      {rows.length === 0 && <p className="muted">No notifications in this category.</p>}
      {rows.map((n) => (
        <div key={n.id} className="panel" style={{ marginBottom: 10 }}>
          <strong>{n.type}{n.read ? '' : ' (new)'}</strong>
          <p>{n.text}</p>
          <small className="muted">{n.date}</small>{' '}
          {!n.read && <button className="btn btn-secondary" onClick={() => upsert('notifications', { ...n, read: true })}>Mark as read</button>}
        </div>
      ))}
      {open && (
        <FormModal title="Announcement to HEWs" initial={{}} fields={[{ name: 'text', label: 'Message' }]} onClose={() => setOpen(false)}
          onSave={(v) => { upsert('notifications', { id: newId('N'), type: 'Announcement', text: v.text, date: day(), read: true }); setOpen(false) }} />
      )}
    </div>
  )
}
