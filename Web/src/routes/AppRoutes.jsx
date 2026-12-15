import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";
import { ROLES } from "../constants";

import Login from "../pages/auth/Login";
import ProfessionalHome from "../pages/professional/ProfessionalHome";
import SupervisorHome from "../pages/supervisor/SupervisorHome";
import AdminHome from "../pages/admin/AdminHome";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleBasedRoute allowedRoles={[ROLES.PROFESSIONAL]} />}>
          <Route path="/professional/*" element={<ProfessionalHome />} />
        </Route>
        <Route element={<RoleBasedRoute allowedRoles={[ROLES.SUPERVISOR]} />}>
          <Route path="/supervisor/*" element={<SupervisorHome />} />
        </Route>
        <Route element={<RoleBasedRoute allowedRoles={[ROLES.ADMIN]} />}>
          <Route path="/admin/*" element={<AdminHome />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
