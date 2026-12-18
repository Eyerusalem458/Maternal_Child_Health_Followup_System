import { useEffect, useState } from 'react'
import { getFacilityReport, getHEWActivityReport } from '../../api/report.api'
import Loader from '../../components/common/Loader'
import ReportFilter from '../../components/reports/ReportFilter'
import FacilityReport from '../../components/reports/FacilityReport'
import HEWActivityReport from '../../components/reports/HEWActivityReport'

const EMPTY = { from: '', to: '', facility: '' }

function Reports() {
  const [filters, setFilters] = useState(EMPTY)
  const [tab, setTab] = useState('facility')
  const [result, setResult] = useState({ key: null, facilityRows: [], hewRows: [], error: '' })

  const { from, to, facility } = filters
  // loading is derived: it is true until the result for the current filters arrives
  const key = [from, to, facility].join('|')
  useEffect(() => {
    let cancelled = false
    Promise.all([
      getFacilityReport({ from, to, facility }),
      getHEWActivityReport({ from, to, facility }),
    ])
      .then(([f, h]) => {
        if (!cancelled) setResult({ key, facilityRows: f.data.data, hewRows: h.data.data, error: '' })
      })
      .catch(() => {
        if (!cancelled) setResult({ key, facilityRows: [], hewRows: [], error: 'Could not load reports.' })
      })
    return () => {
      cancelled = true
    }
  }, [from, to, facility, key])
  const loading = result.key !== key
  const error = result.error
  const { facilityRows, hewRows } = result

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Reports</h1>
          <p className="muted">Facility and health extension worker reports. Export them as CSV or print.</p>
        </div>
      </div>

      <ReportFilter
        filters={filters}
        onChange={(partial) => setFilters((f) => ({ ...f, ...partial }))}
        onReset={() => setFilters(EMPTY)}
      />

      <div className="view-toggle report-tabs">
        <button className={tab === 'facility' ? 'active' : ''} onClick={() => setTab('facility')}>Facility report</button>
        <button className={tab === 'hew' ? 'active' : ''} onClick={() => setTab('hew')}>HEW activity</button>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : tab === 'facility' ? (
        <FacilityReport rows={facilityRows} />
      ) : (
        <HEWActivityReport rows={hewRows} />
      )}
    </div>
  )
}

export default Reports
