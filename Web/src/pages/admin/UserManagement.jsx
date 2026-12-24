import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminFacility, getUsers, roleLabel, setUserStatus, USER_ROLES } from "../../api/user.api";
import { useAuth } from "../../hooks/useAuth";
import { usePagination } from "../../hooks/usePagination";
import Loader from "../../components/common/Loader";
import SearchBar from "../../components/common/SearchBar";
import Pagination from "../../components/common/Pagination";
import DataTable from "../../components/common/DataTable";
import Button from "../../components/common/Button";
import { formatDate } from "../../utils/dateFormatter";

export default function UserManagement() {
  const { user: me } = useAuth();
  const facility = adminFacility(me);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { pageItems, page, setPage, totalPages, reset } = usePagination(users, 6);

  useEffect(() => {
    getUsers({ search, role, status, facility })
      .then((res) => { setUsers(res.data.data); setError(""); })
      .catch(() => setError("Could not load users."))
      .finally(() => setLoading(false));
  }, [search, role, status, facility]);

  const toggleStatus = async (u) => {
    const next = u.status === "active" ? "inactive" : "active";
    if (next === "inactive" && !window.confirm(`Deactivate ${u.name}? They will no longer be able to sign in.`)) return;
    try {
      await setUserStatus(u.id, next);
      setUsers((list) => list.map((x) => (x.id === u.id ? { ...x, status: next } : x)));
    } catch (err) {
      setError(err.response?.data?.message || "Could not change the user status.");
    }
  };

  const columns = [
    { key: "name", label: "Name", render: (u) => <>{u.name}<br /><small className="muted">{u.email}</small></> },
    { key: "role", label: "Role", render: (u) => roleLabel(u.role) },
    { key: "createdAt", label: "Created", render: (u) => formatDate(u.createdAt) },
    { key: "status", label: "Status", render: (u) => <span className={`badge badge-${u.status}`}>{u.status === "active" ? "Active" : "Inactive"}</span> },
    {
      key: "actions",
      label: "",
      render: (u) => (
        <div className="row-actions">
          <Link className="btn btn-secondary btn-sm" to={`/admin/users/${u.id}/edit`}>Edit</Link>
          <Button variant="secondary" disabled={u.id === me?.id} onClick={() => toggleStatus(u)}>
            {u.status === "active" ? "Deactivate" : "Activate"}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>User management</h1>
          <p className="muted">{facility}</p>
        </div>
        <Link className="btn btn-primary" to="/admin/users/new">Create user</Link>
      </div>

      <div className="toolbar">
        <SearchBar value={search} onChange={(v) => { setSearch(v); reset(); }} placeholder="Search by name, email or phone..." />
        <select value={role} onChange={(e) => { setRole(e.target.value); reset(); }} aria-label="Role">
          <option value="">All roles</option>
          {USER_ROLES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); reset(); }} aria-label="Status">
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          {error && <p className="form-error">{error}</p>}
          <DataTable columns={columns} data={pageItems} emptyText="No users found" />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
