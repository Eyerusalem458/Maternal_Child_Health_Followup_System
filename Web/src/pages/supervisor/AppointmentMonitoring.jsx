import { useEffect, useState } from 'react'
import { APPOINTMENT_LABELS, APPOINTMENT_STATUSES, getAppointments } from '../../api/appointment.api'
import { facilities } from '../../data/sampleData'
import { formatDate } from '../../utils/dateFormatter'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import Pagination from '../../components/common/Pagination'
import SearchBar from '../../components/common/SearchBar'
import AppointmentTable from '../../components/appointments/AppointmentTable'
import AppointmentCalendar from '../../components/appointments/AppointmentCalendar'
import AppointmentStatus from '../../components/appointments/AppointmentStatus'

const PAGE_SIZE = 6

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || '-'}</span>
    </div>
  )
}

function AppointmentMonitoring() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [facility, setFacility] = useState('')
  const [view, setView] = useState('list')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState({ key: null, list: [], error: '' })

  // loading is derived: it is true until the result for the current filters arrives
  const key = [search, status, facility].join('|')
  useEffect(() => {
    let cancelled = false
    getAppointments({ search, status, facility })
      .then((res) => {
        if (!cancelled) setResult({ key, list: res.data.data, error: '' })
      })
      .catch(() => {
        if (!cancelled) setResult({ key, list: [], error: 'Could not load appointments.' })
      })
    return () => {
      cancelled = true
    }
  }, [search, status, facility, key])
  const loading = result.key !== key
  const error = result.error
  const appointments = result.list

  const count = (s) => appointments.filter((a) => a.status === s).length
  const totalPages = Math.max(1, Math.ceil(appointments.length / PAGE_SIZE))
  const pageItems = appointments.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const reset = (setter) => (e) => {
    setter(e.target.value)
    setPage(1)
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Appointment Monitoring</h1>
          <p className="muted">Check attended, upcoming and missed appointments.</p>
        </div>
        <div className="view-toggle">
          <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>List</button>
          <button className={view === 'calendar' ? 'active' : ''} onClick={() => setView('calendar')}>Calendar</button>
        </div>
      </div>

      <div className="stat-grid summary-row">
        <div className="stat-card stat-scheduled"><span className="stat-value">{count('scheduled')}</span><span className="stat-label">Scheduled</span></div>
        <div className="stat-card stat-completed"><span className="stat-value">{count('completed')}</span><span className="stat-label">Completed</span></div>
        <div className="stat-card stat-missed"><span className="stat-value">{count('missed')}</span><span className="stat-label">Missed</span></div>
        <div className="stat-card stat-cancelled"><span className="stat-value">{count('cancelled')}</span><span className="stat-label">Cancelled</span></div>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={(v) => { setSearch(v); setPage(1) }}
          placeholder="Search by mother, child, type or HEW..."
        />
        <select value={status} onChange={reset(setStatus)}>
          <option value="">All statuses</option>
          {APPOINTMENT_STATUSES.map((s) => <option key={s} value={s}>{APPOINTMENT_LABELS[s]}</option>)}
        </select>
        <select value={facility} onChange={reset(setFacility)}>
          <option value="">All facilities</option>
          {facilities.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : view === 'calendar' ? (
        <AppointmentCalendar appointments={appointments} onSelect={setSelected} />
      ) : (
        <>
          <AppointmentTable appointments={pageItems} onRowClick={setSelected} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal open={!!selected} title="Appointment details" onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <div className="panel-head">
              <h3>{selected.id}</h3>
              <AppointmentStatus status={selected.status} />
            </div>
            <div className="detail-grid">
              <Item label="Mother">{selected.mother}</Item>
              <Item label="Child">{selected.child !== '-' ? selected.child : ''}</Item>
              <Item label="Type">{selected.type}</Item>
              <Item label="Date">{formatDate(selected.date)}</Item>
              <Item label="Facility">{selected.facility}</Item>
              <Item label="Health extension worker">{selected.hew}</Item>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default AppointmentMonitoring
