import { useEffect, useRef, useState } from "react";
import { currentUser } from "../../services/api/userApi";
import MenuForm from "../../components/form/MenuForm/MenuForm";
import { menuTypes } from "../../components/form/MenuForm/menuTypes";
import { Select } from "../../components/ui/Select/Select";
import "../../components/form/MenuForm/Menu.scss";
import { menuApi, type MenuItem } from "../../services/api/menuApi";

const blank: MenuItem = { name: "", description: "", price: 0, type: "" };

export default function MenuDetailsPage() {
  const isAdmin = true; // set to true only while testing
  // const isAdmin = currentUser()?.is_admin === true; // set to true only while testing
  const [items, setItems] = useState<MenuItem[]>([]);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const load = async () => {
    try {
      setError("");
      setItems(await menuApi.list());
    } catch {
      setError("Couldn't load the menu. Refresh to try again.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);
  useEffect(() => { if (editing) dialog.current?.showModal(); }, [editing]);

  const remove = async (item: MenuItem) => {
    if (!window.confirm(`Delete ${item.name}?`)) return;
    try {
      await menuApi.remove(item.menu_id!);
      await load();
    } catch {
      setError("Couldn't delete the item.");
    }
  };

  const q = query.trim().toLowerCase();
  const shown = items.filter((i) => (!type || i.type === type) && `${i.name} ${i.description}`.toLowerCase().includes(q));

  return (
    <main className="menu">
      <div className="menu__bar">
        <input type="search" aria-label="Search menu" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Select label="Type" value={type} onChange={setType} options={[{ value: "", label: "All" }, ...menuTypes]} />
        {isAdmin && <button className="menu-btn is-primary" aria-label="Add menu item" onClick={() => setEditing(blank)}>+</button>}
      </div>
      {error && <p role="alert" className="menu-error">{error}</p>}
      {loading ? <p>Loading menu...</p> : !shown.length && !error && <p>No menu items found.</p>}
      <div className="menu__grid">
        {shown.map((item) => (
          <article key={item.menu_id} className="menu-card" style={{ cursor: isAdmin ? "pointer" : "default" }}
            onClick={isAdmin ? () => setEditing(item) : undefined}>
            <div className="menu-card__top">
              {item.photo ? <img src={item.photo} alt="" /> : <span className="menu-card__initial">{item.name.charAt(0)}</span>}
              <div><strong>{item.name}</strong><small>{item.type} · ₹{item.price}</small></div>
            </div>
            <p>{item.description}</p>
            {isAdmin && (
              <div className="menu-actions">
                <button className="menu-btn" onClick={() => setEditing(item)}>Edit</button>
                <button className="menu-btn is-danger" onClick={(e) => { e.stopPropagation(); remove(item); }}>Delete</button>
              </div>
            )}
          </article>
        ))}
      </div>
      {editing && (
        <dialog ref={dialog} className="menu-dialog" aria-label="Menu item" onClose={() => setEditing(null)}>
          <MenuForm initial={editing} onClose={() => setEditing(null)}
            onSubmit={async (item) => { await menuApi.save(item); setEditing(null); await load(); }} />
        </dialog>
      )}
    </main>
  );
}
