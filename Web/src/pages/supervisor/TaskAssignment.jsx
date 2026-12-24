import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useStore } from '../../hooks/useStore'
import { day, newId, isOverdue } from '../../api/hew.api'
import DataTable from '../../components/common/DataTable'
import FormModal from '../../components/supervisor/FormModal'

const statuses = ['Pending', 'In progress', 'Completed', 'Reviewed']
const blank = () => ({ id: newId('T'), status: 'Pending', priority: 'Medium', due: day(1) })

export default function TaskAssignment() {
  const { pathname } = useLocation()
  const { store, upsert, nameOf } = useStore()
  const [form, setForm] = useState(() => (pathname.endsWith('new') ? blank() : null))
  const [filter, setFilter] = useState('')
  const rows = store.tasks.filter((t) => !filter || (filter === 'Overdue' ? isOverdue(t) : t.status === filter))

  return (
    <div>
      <div className="page-head">
        <h1>Task Assignment</h1>
        <button className="btn btn-primary" onClick={() => setForm(blank())}>Create task</button>
      </div>
      <div className="toolbar">
        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All tasks</option>
          {[...statuses, 'Overdue'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <DataTable data={rows} emptyText="No tasks" columns={[
        { key: 'title', label: 'Task' },
        { key: 'category', label: 'Category' },
        { key: 'hew', label: 'Assigned HEW', render: (t) => nameOf(t.hewId) },
        { key: 'priority', label: 'Priority' },
        { key: 'due', label: 'Due date', render: (t) => (isOverdue(t) ? `${t.due} (overdue)` : t.due) },
        { key: 'status', label: 'Status' },
        { key: 'actions', label: 'Actions', render: (t) => (
          <div className="action-row">
            <button className="btn btn-secondary" onClick={() => setForm(t)}>Edit or reassign</button>
            {t.status === 'Completed' && <button className="btn btn-primary" onClick={() => upsert('tasks', { ...t, status: 'Reviewed' })}>Mark reviewed</button>}
          </div>
        ) },
      ]} />
      {form && (
        <FormModal title="Task" initial={form} onClose={() => setForm(null)}
          fields={[
            { name: 'title', label: 'Description' },
            { name: 'category', label: 'Category', options: ['Maternal follow-up', 'Child follow-up', 'Overdue appointment', 'Household visit', 'Referral follow-up'] },
            { name: 'hewId', label: 'Assign to', options: store.hews.filter((h) => h.active).map((h) => [h.id, h.name]) },
            { name: 'priority', label: 'Priority', options: ['Low', 'Medium', 'High'] },
            { name: 'due', label: 'Due date', type: 'date' },
            { name: 'status', label: 'Status', options: statuses },
          ]}
          onSave={(v) => { upsert('tasks', v); setForm(null) }} />
      )}
    </div>
  )
}
