import { useEffect, useState } from 'react'
import { FOLLOWUP_LABELS, FOLLOWUP_STATUSES, getFollowups } from '../../api/followup.api'
import { facilities } from '../../data/sampleData'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import Pagination from '../../components/common/Pagination'
import SearchBar from '../../components/common/SearchBar'
import FollowupTable from '../../components/followups/FollowupTable'
import FollowupDetails from '../../components/followups/FollowupDetails'

const PAGE_SIZE = 6

function FollowupMonitoring() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [facility, setFacility] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState({ key: null, list: [], error: '' })

  // loading is derived: it is true until the result for the current filters arrives
  const key = [search, status, facility].join('|')
  useEffect(() => {
    let cancelled = false
    getFollowups({ search, status, facility })
      .then((res) => {
        if (!cancelled) setResult({ key, list: res.data.data, error: '' })
      })
      .catch(() => {
        if (!cancelled) setResult({ key, list: [], error: 'Could not load follow-ups.' })
      })
    return () => {
      cancelled = true
    }
  }, [search, status, facility, key])
  const loading = result.key !== key
  const error = result.error
  const followups = result.list

  const count = (s) => followups.filter((f) => f.status === s).length
  const totalPages = Math.max(1, Math.ceil(followups.length / PAGE_SIZE))
  const pageItems = followups.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const reset = (setter) => (e) => {
    setter(e.target.value)
    setPage(1)
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Follow-up Monitoring</h1>
          <p className="muted">Make sure every follow-up is completed on time.</p>
        </div>
      </div>

      <div className="stat-grid summary-row">
        <div className="stat-card"><span className="stat-value">{followups.length}</span><span className="stat-label">Total</span></div>
        <div className="stat-card stat-pending"><span className="stat-value">{count('pending')}</span><span className="stat-label">Pending</span></div>
        <div className="stat-card stat-overdue"><span className="stat-value">{count('overdue')}</span><span className="stat-label">Overdue</span></div>
        <div className="stat-card stat-completed"><span className="stat-value">{count('completed')}</span><span className="stat-label">Completed</span></div>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={(v) => { setSearch(v); setPage(1) }}
          placeholder="Search by patient, reason, ID or HEW..."
        />
        <select value={status} onChange={reset(setStatus)}>
          <option value="">All statuses</option>
          {FOLLOWUP_STATUSES.map((s) => <option key={s} value={s}>{FOLLOWUP_LABELS[s]}</option>)}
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
      ) : (
        <>
          <FollowupTable followups={pageItems} onRowClick={setSelected} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal open={!!selected} title="Follow-up details" onClose={() => setSelected(null)}>
        {selected && <FollowupDetails followup={selected} />}
      </Modal>
    </div>
  )
}

export default FollowupMonitoring
