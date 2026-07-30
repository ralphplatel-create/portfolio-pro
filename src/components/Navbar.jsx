import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Accueil</NavLink>
        </li>

        <li>
          <NavLink to="/equipe" className={({ isActive }) => isActive ? "active-link" : ""}>Équipe</NavLink>
        </li>

        <li>
          <NavLink to="/projets" className={({ isActive }) => isActive ? "active-link" : ""}>Projets</NavLink>
        </li>

        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""}>Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;