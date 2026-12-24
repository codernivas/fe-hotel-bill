import { useId, useState, type ChangeEvent, type FormEvent } from "react";

import "./Users.scss";
import type { User } from "../../../services/api/userApi";
import { TextField } from "../../ui/TextField/TextField";
import { Select, type SelectOption } from "../../ui/Select/Select";
import { Toggle } from "../../ui/Toggle/Toggle";

const toOptions = (rows: string[][]) =>
  rows.map(([value, icon, description]) => ({
    value,
    label: value,
    icon,
    description,
  }));

const roles = toOptions([
  ["Manager", "📋", "Runs the floor"],
  ["Cashier", "💳", "Handles billing"],
  ["Chef", "🍳", "Runs the kitchen"],
  ["Waiter", "🍽️", "Serves tables"],
]);
const genders = toOptions([
  ["Female", "♀"],
  ["Male", "♂"],
  ["Other", "⚧"],
]);
const idProofs = toOptions([
  ["Aadhaar", "🪪"],
  ["PAN", "💼"],
  ["Passport", "🛂"],
  ["Driving licence", "🚗"],
  ["Voter ID", "🗳️"],
]);

interface Props {
  initial: User;
  selfEdit?: boolean; // Edit profile: work details are read-only
  title?: string;
  submitLabel: string;
  onSubmit: (user: User) => Promise<void>;
  onClose: () => void;
}

export default function UserForm({
  initial,
  selfEdit,
  title,
  submitLabel,
  onSubmit,
  onClose,
}: Props) {
  // a user with no status yet starts as Active; the password starts blank
  const [user, setUser] = useState<User>({
    ...initial,
    status: selfEdit || initial.status ? initial.status : "Active",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const titleId = useId();

  const bind = (key: keyof User) => ({
    value: String(user[key] ?? ""),
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setUser((u) => ({ ...u, [key]: e.target.value })),
  });
  const phone = {
    type: "tel",
    inputMode: "numeric" as const,
    pattern: "[0-9]{10}",
    maxLength: 10,
  };

  const pickPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 1024 * 1024)
      return setError("Choose an image under 1 MB.");
    const reader = new FileReader();
    reader.onload = () => {
      setError("");
      setUser((u) => ({ ...u, photo: String(reader.result) }));
    };
    reader.readAsDataURL(file);
  };

  const submit = async (e: FormEvent) => {

    console.log("ee",e)
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      // a blank password is not sent, so the old one stays
      await onSubmit({ ...user });
    } catch (err: any) {
      setError(
        err.response?.data?.message ??
          "Couldn't save. Check the details and try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const select = (
    label: string,
    key: keyof User,
    options: SelectOption[],
    disabled?: boolean,
  ) => (
    <Select
      label={label}
      options={options}
      disabled={disabled}
      clearable
      value={String(user[key] ?? "")}
      onChange={(value) => setUser((u) => ({ ...u, [key]: value }))}
    />
  );

  const active = user.status === "Active";
  const isAdmin = Boolean(user.is_admin);

  return (
    <form
      className={`user-form${selfEdit ? " user-form--page" : ""}`}
      onSubmit={submit}
      aria-labelledby={selfEdit ? undefined : titleId}
      aria-label={selfEdit ? "Edit profile" : undefined}
    >
      {!selfEdit && (
        <header className="user-form__header">
          <h2 id={titleId}>{title ?? "User details"}</h2>
          <button
            type="button"
            className="user-form__x"
            aria-label="Close"
            onClick={onClose}
          >
            ✕
          </button>
        </header>
      )}

      <div className="user-form__body">
        <label className="user-form__photo">
          {user.photo ? (
            <img src={user.photo} alt="Profile" />
          ) : (
            <span>Add photo</span>
          )}
          <input type="file" accept="image/*" onChange={pickPhoto} />
        </label>

        <div className="user-form__fields">
          {/* Row 1: Name | Admin access */}
          <div className="user-form__row user-form__row--name">
            <TextField label="Name" required {...bind("user_name")} />
            {(!selfEdit || initial.is_admin) && (
              <div className="user-form__toggle">
                <Toggle
                  label="Admin access"
                  tone="success"
                  checked={isAdmin}
                  disabled={selfEdit}
                  onChange={(on) => setUser((u) => ({ ...u, is_admin: on }))}
                />
              </div>
            )}
          </div>

          {/* Row 2: Email | Mobile | Alternate mobile */}
          <div className="user-form__row">
            <TextField
              label="Email"
              type="email"
              required
              disabled={selfEdit}
              {...bind("user_email")}
            />
            <TextField
              label="Mobile"
              required
              disabled={selfEdit}
              {...phone}
              {...bind("user_mobile_no")}
            />
            <TextField
              label="Alternate mobile"
              {...phone}
              {...bind("alternate_mobile_no")}
            />
          </div>

          {/* Row 3: ID proof | ID verification */}
          <div className="user-form__row user-form__row--three">
            {select("ID proof", "id_proof", idProofs, selfEdit)}
            <TextField
              label="ID verification"
              placeholder="ID number"
              disabled={selfEdit}
              {...bind("id_verification")}
            />
            {(!selfEdit || initial.status) && (
              <div className="user-form__toggle">
                <Toggle
                  label={active ? "User Active" : "User Inactive"}
                  checked={active}
                  disabled={selfEdit}
                  onChange={(on) =>
                    setUser((u) => ({
                      ...u,
                      status: on ? "Active" : "Inactive",
                    }))
                  }
                />
              </div>
            )}
          </div>

          {/* Row 4: DOB | DOJ | DOL */}
          <div className="user-form__row">
            <TextField label="Date of birth" type="date" {...bind("dob")} />
            <TextField
              label="Date of joining"
              type="date"
              disabled={selfEdit}
              {...bind("doj")}
            />
            <TextField
              label="Date of leaving"
              type="date"
              disabled={selfEdit}
              {...bind("dol")}
            />
          </div>

          {/* Row 5: Role | Gender | Password | Active */}
          <div className="user-form__row user-form__row--four">
            {select("Role", "role", roles, selfEdit)}
            {select("Gender", "gender", genders)}
       
          </div>

          {/* Row 6: Address */}
          <TextField label="Address" {...bind("address")} />
        </div>
      </div>

      <footer className="user-form__footer">
        {error && (
          <p role="alert" className="user-error">
            {error}
          </p>
        )}
        <div className="user-actions">
          <button type="button" className="user-btn" onClick={onClose}>
            {selfEdit ? "Cancel" : "Close"}
          </button>
          <button
            type="submit"
            className="user-btn is-primary"
            disabled={saving}
          >
            {saving ? "Saving..." : submitLabel}
          </button>
        </div>
      </footer>
    </form>
  );
}
