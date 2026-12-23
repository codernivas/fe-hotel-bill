import { useState, type ChangeEvent, type FormEvent } from "react";

import "./Users.scss";
import type { User } from "../../../services/api/userApi";
import { TextField } from "../../ui/TextField/TextField";
import { Select, type SelectOption } from "../../ui/Select/Select";
const toOptions = (rows: string[][]) =>
  rows.map(([value, icon, description]) => ({ value, label: value, icon, description }));

const roles = toOptions([["Manager", "📋", "Runs the floor"], ["Cashier", "💳", "Handles billing"], ["Chef", "🍳", "Runs the kitchen"], ["Waiter", "🍽️", "Serves tables"]]);
const genders = toOptions([["Female", "♀"], ["Male", "♂"], ["Other", "⚧"]]);
const statuses = toOptions([["Active", "🟢", "Can sign in"], ["Inactive", "⚪", "Access paused"]]);

interface Props {
  initial: User;
  selfEdit?: boolean; // Edit profile: work details are read-only
  submitLabel: string;
  onSubmit: (user: User) => Promise<void>;
  onClose: () => void;
}

export default function UserForm({ initial, selfEdit, submitLabel, onSubmit, onClose }: Props) {
  const [user, setUser] = useState(initial);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const bind = (key: keyof User) => ({
    value: String(user[key] ?? ""),
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setUser({ ...user, [key]: e.target.value }),
  });
  const phone = { type: "tel", inputMode: "numeric" as const, pattern: "[0-9]{10}", maxLength: 10 };

  const pickPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 1024 * 1024) return setError("Choose an image under 1 MB.");
    const reader = new FileReader();
    reader.onload = () => { setError(""); setUser((u) => ({ ...u, photo: String(reader.result) })); };
    reader.readAsDataURL(file);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSubmit(user);
    } catch {
      setError("Couldn't save. Check the details and try again.");
    } finally {
      setSaving(false);
    }
  };

  const select = (label: string, key: keyof User, options: SelectOption[], disabled?: boolean) => (
    <Select label={label} options={options} disabled={disabled} clearable value={String(user[key] ?? "")}
      onChange={(value) => setUser((u) => ({ ...u, [key]: value }))} />
  );

  return (
    <form className="user-form" onSubmit={submit}>
      <label className="user-form__photo">
        {user.photo ? <img src={user.photo} alt="Profile" /> : <span>Add photo</span>}
        <input type="file" accept="image/*" onChange={pickPhoto} />
      </label>
      <div className="user-form__fields">
        <TextField label="Name" required {...bind("user_name")} />
        <div className="user-form__row">
          <TextField label="Date of birth" type="date" {...bind("dob")} />
          <TextField label="Date of joining" type="date" disabled={selfEdit} {...bind("doj")} />
          <TextField label="Mobile" required {...phone} {...bind("user_mobile_no")} />
        </div>
        <TextField label="Address" {...bind("address")} />
        <TextField label="ID verification" placeholder="ID type and number" disabled={selfEdit} {...bind("id_verification")} />
        <div className="user-form__row">
          {select("Role", "role", roles, selfEdit)}
          {select("Gender", "gender", genders)}
          {select("Status", "status", statuses, selfEdit)}
        </div>
        <TextField label="Email" type="email" required disabled={selfEdit} {...bind("user_email")} />
        <TextField label="Alternate mobile" {...phone} {...bind("alternate_mobile_no")} />
        {error && <p role="alert" className="user-error">{error}</p>}
        <div className="user-actions">
          <button type="button" className="user-btn" onClick={onClose}>Close</button>
          <button type="submit" className="user-btn is-primary" disabled={saving}>{saving ? "Saving..." : submitLabel}</button>
        </div>
      </div>
    </form>
  );
}
