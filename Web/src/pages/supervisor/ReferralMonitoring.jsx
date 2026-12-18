import { useEffect, useState } from 'react'
import { getReferrals, REFERRAL_STATUSES, STATUS_LABELS } from '../../api/referral.api'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import Pagination from '../../components/common/Pagination'
import SearchBar from '../../components/common/SearchBar'
import ReferralTable from '../../components/referrals/ReferralTable'
import ReferralDetails from '../../components/referrals/ReferralDetails'

const PAGE_SIZE = 6

// Read-only view: supervisors monitor referrals, healthcare professionals update them.
function ReferralMonitoring() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState({ key: null, list: [], error: '' })

  // loading is derived: it is true until the result for the current filters arrives
  const key = [search, status].join('|')
  useEffect(() => {
    let cancelled = false
    getReferrals({ search, status })
      .then((res) => {
        if (!cancelled) setResult({ key, list: res.data.data, error: '' })
      })
      .catch(() => {
        if (!cancelled) setResult({ key, list: [], error: 'Could not load referrals.' })
      })
    return () => {
      cancelled = true
    }
  }, [search, status, key])
  const loading = result.key !== key
  const error = result.error
  const referrals = result.list

  const count = (s) => referrals.filter((r) => r.status === s).length
  const totalPages = Math.max(1, Math.ceil(referrals.length / PAGE_SIZE))
  const pageItems = referrals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Referral Monitoring</h1>
          <p className="muted">See how referrals move from health posts to health centers.</p>
        </div>
      </div>

      <div className="stat-grid summary-row">
        <div className="stat-card"><span className="stat-value">{referrals.length}</span><span className="stat-label">Total referrals</span></div>
        <div className="stat-card stat-pending"><span className="stat-value">{count('pending')}</span><span className="stat-label">Pending</span></div>
        <div className="stat-card stat-accepted"><span className="stat-value">{count('accepted')}</span><span className="stat-label">Accepted</span></div>
        <div className="stat-card stat-completed"><span className="stat-value">{count('completed')}</span><span className="stat-label">Completed</span></div>
        <div className="stat-card stat-rejected"><span className="stat-value">{count('rejected')}</span><span className="stat-label">Rejected</span></div>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={(v) => { setSearch(v); setPage(1) }}
          placeholder="Search by mother, child, ID or reason..."
        />
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }}>
          <option value="">All statuses</option>
          {REFERRAL_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <ReferralTable referrals={pageItems} onRowClick={setSelected} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal open={!!selected} title="Referral details" onClose={() => setSelected(null)}>
        {selected && <ReferralDetails referral={selected} />}
      </Modal>
    </div>
  )
}

export default ReferralMonitoring
