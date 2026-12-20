import { useEffect, useState } from 'react'
import { getHomeVisits, HOME_VISIT_LABELS, HOME_VISIT_STATUSES } from '../../api/homeVisit.api'
import { facilities } from '../../data/sampleData'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import Pagination from '../../components/common/Pagination'
import SearchBar from '../../components/common/SearchBar'
import HomeVisitTable from '../../components/homeVisits/HomeVisitTable'
import HomeVisitDetails from '../../components/homeVisits/HomeVisitDetails'

const PAGE_SIZE = 6

function HomeVisitMonitoring() {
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
    getHomeVisits({ search, status, facility })
      .then((res) => {
        if (!cancelled) setResult({ key, list: res.data.data, error: '' })
      })
      .catch(() => {
        if (!cancelled) setResult({ key, list: [], error: 'Could not load home visits.' })
      })
    return () => {
      cancelled = true
    }
  }, [search, status, facility, key])
  const loading = result.key !== key
  const error = result.error
  const visits = result.list

  const count = (s) => visits.filter((v) => v.status === s).length
  const totalPages = Math.max(1, Math.ceil(visits.length / PAGE_SIZE))
  const pageItems = visits.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const reset = (setter) => (e) => {
    setter(e.target.value)
    setPage(1)
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Home Visit Monitoring</h1>
          <p className="muted">Review home visits done by health extension workers.</p>
        </div>
      </div>

      <div className="stat-grid summary-row">
        <div className="stat-card"><span className="stat-value">{visits.length}</span><span className="stat-label">Total visits</span></div>
        <div className="stat-card stat-scheduled"><span className="stat-value">{count('scheduled')}</span><span className="stat-label">Scheduled</span></div>
        <div className="stat-card stat-completed"><span className="stat-value">{count('completed')}</span><span className="stat-label">Completed</span></div>
        <div className="stat-card stat-missed"><span className="stat-value">{count('missed')}</span><span className="stat-label">Missed</span></div>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={(v) => { setSearch(v); setPage(1) }}
          placeholder="Search by mother, purpose, ID or HEW..."
        />
        <select value={status} onChange={reset(setStatus)}>
          <option value="">All statuses</option>
          {HOME_VISIT_STATUSES.map((s) => <option key={s} value={s}>{HOME_VISIT_LABELS[s]}</option>)}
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
          <HomeVisitTable visits={pageItems} onRowClick={setSelected} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal open={!!selected} title="Home visit details" onClose={() => setSelected(null)}>
        {selected && <HomeVisitDetails visit={selected} />}
      </Modal>
    </div>
  )
}

export default HomeVisitMonitoring
