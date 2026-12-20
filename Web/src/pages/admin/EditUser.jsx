import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { adminFacility, getUserById, updateUser } from "../../api/user.api";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../../components/common/Loader";
import UserForm from "../../components/admin/UserForm";

export default function EditUser() {
  const { id } = useParams();
  const { user: me } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUserById(id)
      .then((res) => setUser(res.data.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load the user."))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div>
      <div className="page-head">
        <h1>Edit user</h1>
        <Link className="btn btn-secondary" to="/admin/users">Back to users</Link>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <UserForm
          isEdit
          facility={adminFacility(me)}
          initial={user}
          submitLabel="Save changes"
          onSubmit={async (values) => {
            await updateUser(id, values);
            navigate("/admin/users");
          }}
          onCancel={() => navigate("/admin/users")}
        />
      )}
    </div>
  );
}
