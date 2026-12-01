import { useState } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import { logoutUser } from "../api";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  useLocation();
  const isLoggedIn = localStorage.getItem("loggedin") === "true";
  const activeStyle = {
    fontWeight: 700,
    color: " #161616",
    textDecoration: "underline",
  };
  async function handleLogout() {
    await logoutUser();
    setMenuOpen(false);
    navigate("/");
  }
  return (
    <header className="navbar">
      <Link to="/" className="site-title">
        #Vanlife
      </Link>
      <nav aria-label="Main">
        <NavLink
          to="host"
          style={({ isActive }) => (isActive ? activeStyle : null)}
        >
          Host
        </NavLink>
        <NavLink
          to="about"
          style={({ isActive }) => (isActive ? activeStyle : null)}
        >
          About
        </NavLink>
        <NavLink
          to="vans"
          style={({ isActive }) => (isActive ? activeStyle : null)}
        >
          Vans
        </NavLink>
        {isLoggedIn ? (
          <div className="user-menu">
            <button
              className="user-menu-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="User menu"
              aria-expanded={menuOpen}
            >
              <i className="fa-regular fa-user" aria-hidden="true"></i>
            </button>
            {menuOpen && (
              <div className="user-submenu">
                <button onClick={handleLogout}>Log out</button>
              </div>
            )}
          </div>
        ) : (
          <NavLink to="login" aria-label="Log in">
            <i className="fa-regular fa-user" aria-hidden="true"></i>
          </NavLink>
        )}
      </nav>
    </header>
  );
}
