import { useEffect, useState } from 'react'
import { getMothers } from '../../api/mother.api'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import Pagination from '../../components/common/Pagination'
import MotherSearch from '../../components/mothers/MotherSearch'
import MotherTable from '../../components/mothers/MotherTable'
import MotherDetails from '../../components/mothers/MotherDetails'

const PAGE_SIZE = 6
const EMPTY = { search: '', stage: '', risk: '', facility: '' }

function MotherMonitoring() {
  const [filters, setFilters] = useState(EMPTY)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState({ key: null, list: [], error: '' })

  const { search, stage, risk, facility } = filters
  // loading is derived: it is true until the result for the current filters arrives
  const key = [search, stage, risk, facility].join('|')
  useEffect(() => {
    let cancelled = false
    getMothers({ search, stage, risk, facility })
      .then((res) => {
        if (!cancelled) setResult({ key, list: res.data.data, error: '' })
      })
      .catch(() => {
        if (!cancelled) setResult({ key, list: [], error: 'Could not load mothers.' })
      })
    return () => {
      cancelled = true
    }
  }, [search, stage, risk, facility, key])
  const loading = result.key !== key
  const error = result.error
  const mothers = result.list

  const change = (partial) => {
    setFilters((f) => ({ ...f, ...partial }))
    setPage(1)
  }

  const totalPages = Math.max(1, Math.ceil(mothers.length / PAGE_SIZE))
  const pageItems = mothers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Mother Monitoring</h1>
          <p className="muted">Track pregnant and postnatal mothers across all facilities.</p>
        </div>
      </div>

      <div className="stat-grid summary-row">
        <div className="stat-card"><span className="stat-value">{mothers.length}</span><span className="stat-label">Mothers shown</span></div>
        <div className="stat-card stat-high"><span className="stat-value">{mothers.filter((m) => m.risk === 'high').length}</span><span className="stat-label">High risk</span></div>
        <div className="stat-card stat-accepted"><span className="stat-value">{mothers.filter((m) => m.stage === 'Pregnant').length}</span><span className="stat-label">Pregnant</span></div>
        <div className="stat-card stat-completed"><span className="stat-value">{mothers.filter((m) => m.stage === 'Postnatal').length}</span><span className="stat-label">Postnatal</span></div>
      </div>

      <MotherSearch filters={filters} onChange={change} />

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <MotherTable mothers={pageItems} onRowClick={setSelected} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal open={!!selected} title="Mother details" onClose={() => setSelected(null)}>
        {selected && <MotherDetails mother={selected} />}
      </Modal>
    </div>
  )
}

export default MotherMonitoring
