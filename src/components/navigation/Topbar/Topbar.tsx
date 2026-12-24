import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Topbar.scss";

interface Props {
  hotelName: string;
  logoSrc?: string;
  avatarSrc?: string;
}

const AUTH_KEYS = [
  "accessToken",
  "user",
  "user_mem_id",
  "user_name",
  "user_email",
  "user_mobile_no",
];

function readUser(): {
  user_name?: string;
  user_email?: string;
  user_img?: string | null;
} {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}") ?? {};
  } catch {
    return {};
  }
}
const initials = (text: string) =>
  text
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export default function Topbar({ hotelName, logoSrc, avatarSrc }: Props) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLButtonElement>(null);
  const user = readUser();
  const name = user.user_name || "User";
  const [failedSrc, setFailedSrc] = useState("");
  const photo = avatarSrc || user.user_img || "";
  const showPhoto = photo !== "" && photo !== failedSrc;

  useEffect(() => setOpen(false), [pathname]);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      avatarRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const logout = () => {
    AUTH_KEYS.forEach((key) => localStorage.removeItem(key));
    navigate("/login", { replace: true });
  };

  return (
    <header className="topbar">
      <div className="topbar__start">
        <Link to="/dashboard" className="topbar__brand">
          <span className="topbar__logo">
            {logoSrc ? <img src={logoSrc} alt="" /> : initials(hotelName)}
          </span>
          <span className="topbar__name">{hotelName}</span>
        </Link>

        <nav aria-label="Main" className="topbar__nav">
          {pathname !== "/dashboard" && (
            <NavLink to="/dashboard" className="topbar__link">
              Dashboard
            </NavLink>
          )}
          {pathname !== "/menupage" && (
            <NavLink to="/menupage" className="topbar__link">
              Menu
            </NavLink>
          )}
        </nav>
      </div>

      <div className="topbar__user" ref={menuRef}>
        <button
          ref={avatarRef}
          type="button"
          className="topbar__avatar"
          aria-expanded={open}
          aria-label={`Account menu for ${name}`}
          onClick={() => setOpen(!open)}
        >
          {/* {avatarSrc ? <img src={avatarSrc} alt="" /> : initials(name)} */}
          {showPhoto ? (
            <img src={photo} alt="" onError={() => setFailedSrc(photo)} />
          ) : (
            initials(name)
          )}
        </button>
        {open && (
          <div className="topbar__menu">
            <div className="topbar__who">
              <strong>{name}</strong>
              {user.user_email && <small>{user.user_email}</small>}
            </div>
            <Link to="/profile" onClick={() => setOpen(false)}>
              Edit profile
            </Link>
            <button type="button" className="is-danger" onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
