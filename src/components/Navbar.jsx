import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2>RAWAT CRANE & LIFTERS</h2>

      <div className="menu-icon" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <ul className={open ? "nav-links open" : "nav-links"}>
        <li><NavLink onClick={() => setOpen(false)} to="/">Home</NavLink></li>
        <li><NavLink onClick={() => setOpen(false)} to="/about">About</NavLink></li>
        <li><NavLink onClick={() => setOpen(false)} to="/services">Services</NavLink></li>
        <li><NavLink onClick={() => setOpen(false)} to="/fleet">Fleet</NavLink></li>
        <li><NavLink onClick={() => setOpen(false)} to="/contact">Contact</NavLink></li>
      </ul>
    </nav>
  );
}
