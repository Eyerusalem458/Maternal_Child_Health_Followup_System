import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";

import Splash from "../pages/auth/Splash";
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";

import ProfessionalLayout from "../layouts/ProfessionalLayout";
import ProfessionalDashboard from "../pages/professional/ProfessionalDashboard";
import IncomingReferrals from "../pages/professional/IncomingReferrals";
import ReferralDetails from "../pages/professional/ReferralDetails";
import UpdateReferralStatus from "../pages/professional/UpdateReferralStatus";
import ReferralFeedback from "../pages/professional/ReferralFeedback";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<ProtectedRoute />}>
        {/* ---------- Healthcare professional (Member 1) ---------- */}
        <Route element={<RoleBasedRoute allowedRoles={["professional"]} />}>
          <Route path="/professional" element={<ProfessionalLayout />}>
            <Route index element={<ProfessionalDashboard />} />
            <Route path="referrals" element={<IncomingReferrals />} />
            <Route path="referrals/:id" element={<ReferralDetails />} />
            <Route path="referrals/:id/status" element={<UpdateReferralStatus />} />
            <Route path="referrals/:id/feedback" element={<ReferralFeedback />} />
          </Route>
        </Route>

        {/* ---------- Supervisor (Member 2): add routes here when merged ---------- */}
        {/* ---------- Admin (Member 3): add routes here when merged ---------- */}
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
