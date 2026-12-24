
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";

// Authentication
import Splash from "../pages/auth/Splash";
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";

// Professional
import ProfessionalLayout from "../layouts/ProfessionalLayout";
import ProfessionalDashboard from "../pages/professional/ProfessionalDashboard";
import IncomingReferrals from "../pages/professional/IncomingReferrals";
import ReferralDetails from "../pages/professional/ReferralDetails";
import UpdateReferralStatus from "../pages/professional/UpdateReferralStatus";
import ReferralFeedback from "../pages/professional/ReferralFeedback";

// Admin
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import UserManagement from "../pages/admin/UserManagement";
import CreateUser from "../pages/admin/CreateUser";
import EditUser from "../pages/admin/EditUser";
import FacilityManagement from "../pages/admin/FacilityManagement";
import SystemSettings from "../pages/admin/SystemSettings";
import SMSManagement from "../pages/admin/SMSManagement";
import SMSHistory from "../pages/admin/SMSHistory";

// Common account settings
import CommonAccountSettings from "../pages/common/AccountSettings";

// Supervisor
import SupervisorLayout from "../layouts/SupervisorLayout";
import SupervisorDashboard from "../pages/supervisor/SupervisorDashboard";
import MotherMonitoring from "../pages/supervisor/MotherMonitoring";
import ChildMonitoring from "../pages/supervisor/ChildMonitoring";
import AppointmentMonitoring from "../pages/supervisor/AppointmentMonitoring";
import FollowupMonitoring from "../pages/supervisor/FollowupMonitoring";
import HomeVisitMonitoring from "../pages/supervisor/HomeVisitMonitoring";
import ReferralMonitoring from "../pages/supervisor/ReferralMonitoring";
import Reports from "../pages/supervisor/Reports";
import ManageHEWs from "../pages/supervisor/ManageHEWs";
import AttendanceManagement from "../pages/supervisor/AttendanceManagement";
import TaskAssignment from "../pages/supervisor/TaskAssignment";
import Notifications from "../pages/supervisor/Notifications";
import SupervisorAccountSettings from "../pages/supervisor/AccountSettings";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<ProtectedRoute />}>

        {/* Healthcare Professional */}
        <Route element={<RoleBasedRoute allowedRoles={["professional"]} />}>
          <Route path="/professional" element={<ProfessionalLayout />}>
            <Route index element={<ProfessionalDashboard />} />
            <Route path="referrals" element={<IncomingReferrals />} />
            <Route path="referrals/:id" element={<ReferralDetails />} />
            <Route path="referrals/:id/status" element={<UpdateReferralStatus />} />
            <Route path="referrals/:id/feedback" element={<ReferralFeedback />} />
            <Route path="account" element={<CommonAccountSettings />} />
          </Route>
        </Route>

        {/* Administrator */}
        <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="users/new" element={<CreateUser />} />
            <Route path="users/:id/edit" element={<EditUser />} />
            <Route path="facilities" element={<FacilityManagement />} />
            <Route path="settings" element={<SystemSettings />} />
            <Route path="sms" element={<SMSManagement />} />
            <Route path="sms/history" element={<SMSHistory />} />
            <Route path="account" element={<CommonAccountSettings />} />
          </Route>
        </Route>

        {/* Supervisor */}
        <Route element={<RoleBasedRoute allowedRoles={["supervisor"]} />}>
          <Route path="/supervisor" element={<SupervisorLayout />}>
            <Route index element={<SupervisorDashboard />} />
            <Route path="mothers" element={<MotherMonitoring />} />
            <Route path="children" element={<ChildMonitoring />} />
            <Route path="appointments" element={<AppointmentMonitoring />} />
            <Route path="followups" element={<FollowupMonitoring />} />
            <Route path="home-visits" element={<HomeVisitMonitoring />} />
            <Route path="referrals" element={<ReferralMonitoring />} />
            <Route path="reports" element={<Reports />} />
            <Route path="hews" element={<ManageHEWs />} />
            <Route path="attendance" element={<AttendanceManagement />} />
            <Route path="attendance/schedule" element={<AttendanceManagement key="schedule" />} />
            <Route path="tasks" element={<TaskAssignment />} />
            <Route path="tasks/new" element={<TaskAssignment key="new" />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="account" element={<SupervisorAccountSettings />} />
          </Route>
        </Route>

      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
