import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useStore } from '../../hooks/useStore'
import { day, newId } from '../../api/hew.api'
import DataTable from '../../components/common/DataTable'
import FormModal from '../../components/supervisor/FormModal'

const tabs = ['Schedules', 'Daily', 'History', 'Requests', 'Reports']
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const statuses = ['Present', 'Late', 'Absent', 'On leave']

export default function AttendanceManagement() {
  const { pathname } = useLocation()
  const { store, update, upsert, nameOf } = useStore()
  const [tab, setTab] = useState(pathname.endsWith('schedule') ? 'Schedules' : 'Daily')
  const [date, setDate] = useState(day())
  const [hewId, setHewId] = useState('')
  const [from, setFrom] = useState(day(-30))
  const [to, setTo] = useState(day())
  const [form, setForm] = useState(null)
  const [days, setDays] = useState([])
  const hewOptions = store.hews.filter((h) => h.active).map((h) => [h.id, h.name])
  const name = { key: 'hew', label: 'HEW', render: (r) => nameOf(r.hewId) }
  const history = store.attendance
    .filter((a) => (!hewId || a.hewId === hewId) && a.date >= from && a.date <= to)
    .sort((a, b) => b.date.localeCompare(a.date))
  const count = (id, s) => history.filter((a) => a.hewId === id && s.includes(a.status)).length
  const attendanceColumns = [
    name,
    { key: 'date', label: 'Date' },
    { key: 'checkIn', label: 'Check in', render: (r) => r.checkIn || '-' },
    { key: 'checkOut', label: 'Check out', render: (r) => r.checkOut || '-' },
    { key: 'status', label: 'Status' },
    { key: 'note', label: 'Explanation', render: (r) => r.note || '-' },
    { key: 'edit', label: '', render: (r) => <button className="btn btn-secondary" onClick={() => setForm({ kind: 'record', value: r })}>Edit</button> },
  ]
  // a schedule never marks anyone present: no record means "Not recorded"
  const daily = store.hews.filter((h) => h.active).map((h) =>
    store.attendance.find((a) => a.hewId === h.id && a.date === date) ||
    { id: `${h.id}-${date}`, hewId: h.id, date, status: 'Not recorded', checkIn: '', checkOut: '', note: '' })

  const openSchedule = (s) => { setDays(s.days || weekdays.slice(0, 5)); setForm({ kind: 'schedule', value: s }) }
  const decide = (r, status) => {
    const changes = { requests: store.requests.map((x) => (x.id === r.id ? { ...r, status } : x)) }
    if (status === 'Approved') {
      const old = store.attendance.find((a) => a.hewId === r.hewId && a.date === r.date)
      const record = { id: newId('A'), checkIn: '', checkOut: '', ...old, hewId: r.hewId, date: r.date, status: r.type === 'Leave' ? 'On leave' : 'Present', note: r.detail }
      changes.attendance = old ? store.attendance.map((a) => (a === old ? record : a)) : [record, ...store.attendance]
    }
    update(changes)
  }
  const filters = (
    <div className="toolbar">
      <select aria-label="HEW" value={hewId} onChange={(e) => setHewId(e.target.value)}>
        <option value="">All HEWs</option>
        {store.hews.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
      </select>
      <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
      <label>To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
    </div>
  )

  return (
    <div>
      <div className="page-head"><h1>Attendance Management</h1></div>
      <div className="view-toggle">
        {tabs.map((t) => <button key={t} className={t === tab ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      {tab === 'Schedules' && (
        <>
          <p><button className="btn btn-primary" onClick={() => openSchedule({ id: newId('S') })}>Assign schedule</button></p>
          <DataTable data={store.schedules} columns={[
            name,
            { key: 'days', label: 'Days', render: (s) => s.days.join(', ') },
            { key: 'hours', label: 'Hours', render: (s) => `${s.start} to ${s.end}` },
            { key: 'from', label: 'Effective from' },
            { key: 'edit', label: '', render: (s) => <button className="btn btn-secondary" onClick={() => openSchedule(s)}>Update</button> },
          ]} />
        </>
      )}
      {tab === 'Daily' && (
        <>
          <div className="toolbar"><input type="date" aria-label="Date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
          <DataTable data={daily} columns={attendanceColumns} />
        </>
      )}
      {tab === 'History' && <>{filters}<DataTable data={history} columns={attendanceColumns} /></>}
      {tab === 'Requests' && (
        <DataTable data={store.requests} emptyText="No requests" columns={[
          name, { key: 'type', label: 'Type' }, { key: 'date', label: 'Date' }, { key: 'detail', label: 'Reason' },
          { key: 'status', label: 'Status', render: (r) => (r.status !== 'Pending' ? r.status : (
            <div className="action-row">
              <button className="btn btn-primary" onClick={() => decide(r, 'Approved')}>Approve</button>
              <button className="btn btn-danger" onClick={() => decide(r, 'Rejected')}>Reject</button>
            </div>
          )) },
        ]} />
      )}
      {tab === 'Reports' && (
        <>
          {filters}
          <DataTable data={store.hews.filter((h) => !hewId || h.id === hewId)} columns={[
            { key: 'name', label: 'HEW' },
            { key: 'total', label: 'Recorded working days', render: (h) => count(h.id, statuses) },
            { key: 'present', label: 'Attended', render: (h) => count(h.id, ['Present', 'Late']) },
            { key: 'absent', label: 'Absent', render: (h) => count(h.id, ['Absent']) },
            { key: 'late', label: 'Late', render: (h) => count(h.id, ['Late']) },
            { key: 'leave', label: 'Leave', render: (h) => count(h.id, ['On leave']) },
          ]} />
        </>
      )}
      {form?.kind === 'schedule' && (
        <FormModal title="Attendance schedule" initial={form.value} onClose={() => setForm(null)}
          fields={[
            { name: 'hewId', label: 'HEW', options: hewOptions },
            { name: 'start', label: 'Start time', type: 'time' },
            { name: 'end', label: 'End time', type: 'time' },
            { name: 'from', label: 'Effective date', type: 'date' },
          ]}
          extra={
            <fieldset>
              <legend>Working days</legend>
              {weekdays.map((d) => (
                <label key={d} style={{ display: 'inline-block', marginRight: 10 }}>
                  <input type="checkbox" checked={days.includes(d)} onChange={() => setDays(weekdays.filter((w) => (w === d) !== days.includes(w)))} /> {d}
                </label>
              ))}
            </fieldset>
          }
          onSave={(v) => {
            if (!days.length) return window.alert('Choose at least one working day.')
            const others = store.schedules.filter((s) => s.id !== v.id && s.hewId !== v.hewId)
            update({ schedules: [{ ...v, days }, ...others] })
            setForm(null)
          }} />
      )}
      {form?.kind === 'record' && (
        <FormModal title={`${nameOf(form.value.hewId)}, ${form.value.date}`} initial={form.value} onClose={() => setForm(null)}
          fields={[
            { name: 'status', label: 'Status', options: statuses },
            { name: 'checkIn', label: 'Check in', type: 'time', optional: true },
            { name: 'checkOut', label: 'Check out', type: 'time', optional: true },
            { name: 'note', label: 'Explanation', optional: true },
          ]}
          onSave={(v) => { upsert('attendance', v); setForm(null) }} />
      )}
    </div>
  )
}
