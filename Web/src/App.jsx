import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import SupervisorLayout from './layouts/SupervisorLayout'
import SupervisorDashboard from './pages/supervisor/SupervisorDashboard'
import PageStub from './pages/supervisor/PageStub'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/supervisor" replace />} />
        <Route path="/supervisor" element={<SupervisorLayout />}>
          <Route index element={<SupervisorDashboard />} />
          <Route path="mothers" element={<PageStub title="Mother Monitoring" />} />
          <Route path="children" element={<PageStub title="Child Monitoring" />} />
          <Route path="appointments" element={<PageStub title="Appointment Monitoring" />} />
          <Route path="followups" element={<PageStub title="Follow-up Monitoring" />} />
          <Route path="home-visits" element={<PageStub title="Home Visit Monitoring" />} />
          <Route path="referrals" element={<PageStub title="Referral Monitoring" />} />
          <Route path="reports" element={<PageStub title="Reports" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App