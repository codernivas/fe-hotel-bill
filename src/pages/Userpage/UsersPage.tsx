import { useEffect, useRef, useState } from "react";
import { currentUser, userApi, type User } from "../../services/api/userApi";
import UserForm from "../../components/form/UserForm/UserForm";
import { Select } from "../../components/ui/Select/Select";

const blank: User = { user_name: "", user_email: "", user_mobile_no: "" };
const toOptions = (rows: string[][]) =>
  rows.map(([value, icon, description]) => ({
    value,
    label: value,
    icon,
    description,
  }));

const statuses = toOptions([
  ["Active", "🟢", "Can sign in"],
  ["Inactive", "⚪", "Access paused"],
]);

export default function UsersPage() {
  const isAdmin = true;
  // const isAdmin = currentUser()?.is_admin === true;
  const [users, setUsers] = useState<User[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<User | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const load = async () => {
    try {
      setError("");
      setUsers(await userApi.list());
    } catch {
      setError("Couldn't load users. Refresh to try again.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    if (editing) dialog.current?.showModal();
  }, [editing]);

  const remove = async (user: User) => {
    if (!window.confirm(`Delete ${user.user_name}?`)) return;
    try {
      await userApi.remove(user.user_mem_id!);
      await load();
    } catch {
      setError("Couldn't delete the user.");
    }
  };

  const q = query.trim().toLowerCase();
  const shown = users.filter(
    (u) =>
      (!status || u.status === status) &&
      `${u.user_name} ${u.user_email} ${u.user_mobile_no}`
        .toLowerCase()
        .includes(q),
  );

  return (
    <main className="users">
      <div className="users__bar">
        <input
          type="search"
          aria-label="Search users"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select
          label=""
          value={status}
          onChange={setStatus}
          options={[{ value: "", label: "All", icon: "👥" }, ...statuses]}
        />
        {isAdmin && (
          <button
            className="user-btn is-primary"
            aria-label="Add user"
            onClick={() => setEditing(blank)}
          >
            +
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="user-error">
          {error}
        </p>
      )}
      {loading ? (
        <p>Loading users...</p>
      ) : (
        !shown.length && !error && <p>No users found.</p>
      )}
      <div className="users__grid">
        {shown.map((u) => (
          <article
            key={u.user_mem_id}
            className="user-card"
            onClick={isAdmin ? () => setEditing(u) : undefined}
            style={{ cursor: isAdmin ? "pointer" : "default" }}
          >
            <div className="user-card__top">
              {u.photo ? (
                <img src={u.photo} alt="" />
              ) : (
                <span className="user-card__initial">
                  {u.user_name.charAt(0)}
                </span>
              )}
              <div>
                <strong>{u.user_name}</strong>
                <small>{u.role || "No role"}</small>
              </div>
            </div>
            <p>
              {u.user_mobile_no}
              <br />
              {u.user_email}
              <br />
              {u.address}
            </p>
            {isAdmin && (
              <div className="user-actions">
                <button className="user-btn" onClick={() => setEditing(u)}>
                  Edit
                </button>
                <button
                  className="user-btn is-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(u);
                  }}
                >
                  Delete
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
      {editing && (
        <dialog
          ref={dialog}
          className="user-dialog"
          aria-label="User details"
          onClose={() => setEditing(null)}
        >
          <UserForm
            initial={editing}
            submitLabel={editing.user_mem_id ? "Save" : "Add"}
            onClose={() => setEditing(null)}
            onSubmit={async (user) => {
              await userApi.save(user);
              setEditing(null);
              await load();
            }}
          />
        </dialog>
      )}
    </main>
  );
}
