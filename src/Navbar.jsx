import { useState } from "react";
import "./NavBar.css";

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container-fluid" id="ContNavbar">
        <span className="navbar-text">Start Bootstrap</span>

        {/* Botón hamburguesa (oculto en desktop por CSS) */}
        <button
          id="nav-toggle"
          className="hamburger"
          aria-label="Abrir menú"
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
        ☰
        </button>

        {/* Menú de escritorio (no se toca) */}
        <div className="collapse navbar-collapse">
          <div className="navbar-nav me-auto mb-2" id="navbarText">
            <div id="pcmenu" style={{ display: "flex"}}>
                <div className="nav-item" ><a className="nav-link active" href="#">Home</a></div>
                <div className="nav-item"><a className="nav-link" href="#">About</a></div>
                <div className="nav-item"><a className="nav-link" href="#">Service</a></div>
                <div className="nav-item"><a className="nav-link" href="#">Contact</a></div>
            </div>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        <ul id="mobile-menu" className={`dropdown-menu ${open ? "show" : ""}`} role="menu">
          <li><a className="dropdown-item" href="#">Home</a></li>
          <li><a className="dropdown-item" href="#">About</a></li>
          <li><a className="dropdown-item" href="#">Service</a></li>
          <li><a className="dropdown-item" href="#">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default NavBar;
