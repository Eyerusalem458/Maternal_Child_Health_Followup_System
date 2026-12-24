import { useState } from 'react'
import { useStore } from '../../hooks/useStore'
import { facilities, newId, isOverdue } from '../../api/hew.api'
import DataTable from '../../components/common/DataTable'
import Modal from '../../components/common/Modal'
import FormModal from '../../components/supervisor/FormModal'

const fields = [
  { name: 'name', label: 'Full name' },
  { name: 'phone', label: 'Phone' },
  { name: 'facility', label: 'Health center', options: facilities },
  { name: 'duties', label: 'Responsibilities' },
]

export default function ManageHEWs() {
  const { store, upsert } = useStore()
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(null)
  const [viewId, setViewId] = useState(null)
  const view = store.hews.find((h) => h.id === viewId)
  const rows = store.hews.filter((h) => `${h.id} ${h.name} ${h.facility}`.toLowerCase().includes(search.toLowerCase()))
  const tasks = store.tasks.filter((t) => t.hewId === viewId)
  const attendance = store.attendance.filter((a) => a.hewId === viewId)

  return (
    <div>
      <div className="page-head">
        <h1>Manage HEWs</h1>
        <button className="btn btn-primary" onClick={() => setForm({ id: newId('HEW'), active: true })}>Register HEW</button>
      </div>
      <div className="toolbar">
        <input className="search-bar" aria-label="Search HEWs" placeholder="Search name, ID or health center" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <DataTable data={rows} columns={[
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'facility', label: 'Health center' },
        { key: 'active', label: 'Account', render: (h) => (h.active ? 'Active' : 'Inactive') },
        { key: 'actions', label: 'Actions', render: (h) => (
          <div className="action-row">
            <button className="btn btn-secondary" onClick={() => setViewId(h.id)}>View</button>
            <button className="btn btn-secondary" onClick={() => setForm(h)}>Edit</button>
            <button className="btn btn-secondary" onClick={() => upsert('hews', { ...h, active: !h.active })}>{h.active ? 'Deactivate' : 'Activate'}</button>
          </div>
        ) },
      ]} />
      {form && <FormModal title="HEW details" fields={fields} initial={form} onClose={() => setForm(null)} onSave={(v) => { upsert('hews', v); setForm(null) }} />}
      {view && (
        <Modal open title={`${view.name} (${view.id})`} onClose={() => setViewId(null)}>
          <p>Phone: {view.phone}</p>
          <p>Health center: {view.facility}</p>
          <p>Responsibilities: {view.duties}</p>
          <h4>Performance</h4>
          <p>Tasks completed: {tasks.filter((t) => ['Completed', 'Reviewed'].includes(t.status)).length} of {tasks.length}</p>
          <p>Overdue tasks: {tasks.filter(isOverdue).length}</p>
          <p>Days attended: {attendance.filter((a) => ['Present', 'Late'].includes(a.status)).length} of {attendance.length} recorded</p>
        </Modal>
      )}
    </div>
  )
}
