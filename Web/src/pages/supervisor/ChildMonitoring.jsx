import { useEffect, useState } from 'react'
import {
  getChildren,
  NUTRITION_LABELS,
  NUTRITION_STATUSES,
  VACCINATION_LABELS,
  VACCINATION_STATUSES,
} from '../../api/child.api'
import { facilities } from '../../data/sampleData'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import Pagination from '../../components/common/Pagination'
import SearchBar from '../../components/common/SearchBar'
import ChildTable from '../../components/children/ChildTable'
import ChildDetails from '../../components/children/ChildDetails'

const PAGE_SIZE = 6

function ChildMonitoring() {
  const [search, setSearch] = useState('')
  const [vaccination, setVaccination] = useState('')
  const [nutrition, setNutrition] = useState('')
  const [facility, setFacility] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState({ key: null, list: [], error: '' })

  // loading is derived: it is true until the result for the current filters arrives
  const key = [search, vaccination, nutrition, facility].join('|')
  useEffect(() => {
    let cancelled = false
    getChildren({ search, vaccination, nutrition, facility })
      .then((res) => {
        if (!cancelled) setResult({ key, list: res.data.data, error: '' })
      })
      .catch(() => {
        if (!cancelled) setResult({ key, list: [], error: 'Could not load children.' })
      })
    return () => {
      cancelled = true
    }
  }, [search, vaccination, nutrition, facility, key])
  const loading = result.key !== key
  const error = result.error
  const children = result.list

  const totalPages = Math.max(1, Math.ceil(children.length / PAGE_SIZE))
  const pageItems = children.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const reset = (setter) => (e) => {
    setter(e.target.value)
    setPage(1)
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Child Monitoring</h1>
          <p className="muted">Vaccination and nutrition status of children under follow-up.</p>
        </div>
      </div>

      <div className="stat-grid summary-row">
        <div className="stat-card"><span className="stat-value">{children.length}</span><span className="stat-label">Children shown</span></div>
        <div className="stat-card stat-overdue"><span className="stat-value">{children.filter((c) => c.vaccination === 'overdue').length}</span><span className="stat-label">Vaccination overdue</span></div>
        <div className="stat-card stat-pending"><span className="stat-value">{children.filter((c) => c.nutrition === 'moderate').length}</span><span className="stat-label">Moderate malnutrition</span></div>
        <div className="stat-card stat-rejected"><span className="stat-value">{children.filter((c) => c.nutrition === 'severe').length}</span><span className="stat-label">Severe malnutrition</span></div>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={(v) => { setSearch(v); setPage(1) }}
          placeholder="Search by child, mother, ID or HEW..."
        />
        <select value={vaccination} onChange={reset(setVaccination)}>
          <option value="">All vaccination</option>
          {VACCINATION_STATUSES.map((s) => <option key={s} value={s}>{VACCINATION_LABELS[s]}</option>)}
        </select>
        <select value={nutrition} onChange={reset(setNutrition)}>
          <option value="">All nutrition</option>
          {NUTRITION_STATUSES.map((s) => <option key={s} value={s}>{NUTRITION_LABELS[s]}</option>)}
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
          <ChildTable childList={pageItems} onRowClick={setSelected} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal open={!!selected} title="Child details" onClose={() => setSelected(null)}>
        {selected && <ChildDetails child={selected} />}
      </Modal>
    </div>
  )
}

export default ChildMonitoring
