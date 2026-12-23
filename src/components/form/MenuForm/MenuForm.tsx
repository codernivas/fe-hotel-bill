import { useState, type ChangeEvent, type FormEvent } from "react";
import { TextField } from "../../ui/TextField/TextField";
import { Select } from "../../ui/Select/Select";
import { menuTypes } from "./menuTypes";
import "./Menu.scss";
import type { MenuItem } from "../../../services/api/menuApi";

interface Props {
  initial: MenuItem;
  onSubmit: (item: MenuItem) => Promise<void>;
  onClose: () => void;
}

export default function MenuForm({ initial, onSubmit, onClose }: Props) {
  const [item, setItem] = useState(initial);
  const [price, setPrice] = useState(initial.price ? String(initial.price) : "");
  const [error, setError] = useState("");
  const [typeError, setTypeError] = useState("");
  const [saving, setSaving] = useState(false);

  const pickPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 1024 * 1024) return setError("Choose an image under 1 MB.");
    const reader = new FileReader();
    reader.onload = () => { setError(""); setItem((i) => ({ ...i, photo: String(reader.result) })); };
    reader.readAsDataURL(file);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!item.type) return setTypeError("Choose a type.");
    setSaving(true);
    setError("");
    try {
      await onSubmit({ ...item, name: item.name.trim(), price: Number(price) });
    } catch {
      setError("Couldn't save. Check the details and try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="menu-form" onSubmit={submit}>
      <label className="menu-form__photo">
        {item.photo ? <img src={item.photo} alt="Menu item" /> : <span>Add photo</span>}
        <input type="file" accept="image/*" onChange={pickPhoto} />
      </label>
      <div className="menu-form__fields">
        <TextField label="Name" required value={item.name} onChange={(e) => setItem({ ...item, name: e.target.value })} />
        <TextField label="Description" value={item.description} onChange={(e) => setItem({ ...item, description: e.target.value })} />
        <TextField label="Price (₹)" type="number" min="1" step="0.01" required value={price} onChange={(e) => setPrice(e.target.value)} />
        <Select label="Type" options={menuTypes} value={item.type} error={typeError}
          onChange={(type) => { setTypeError(""); setItem((i) => ({ ...i, type })); }} />
        {error && <p role="alert" className="menu-error">{error}</p>}
        <div className="menu-actions">
          <button type="button" className="menu-btn" onClick={onClose}>Close</button>
          <button type="submit" className="menu-btn is-primary" disabled={saving}>
            {saving ? "Saving..." : item.menu_id ? "Save" : "Add"}
          </button>
        </div>
      </div>
    </form>
  );
}
