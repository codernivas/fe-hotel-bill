import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { currentUser, userApi, type User } from "../../services/api/userApi";
import UserForm from "../../components/form/UserForm/UserForm";

export default function ProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const id = currentUser()?.user_mem_id;
    if (!id) {
      navigate("/login", { replace: true });
      return;
    }
    userApi
      .get(id)
      .then(setUser)
      .catch(() => setError("Couldn't load your profile."));
  }, [navigate]);
  if (!user)
    return (
      <main className="users">
        <p>{error || "Loading profile..."}</p>
      </main>
    );

  return (
    <main className="users">
      <h1>Edit profile</h1>
      <UserForm
        initial={user}
        selfEdit
        submitLabel="Save"
        onClose={() => navigate("/dashboard")}
        onSubmit={async (updated) => {
          await userApi.save(updated);
          localStorage.setItem(
            "user",
            JSON.stringify({ ...currentUser(), ...updated }),
          );
          navigate("/dashboard");
        }}
      />
    </main>
  );
}
