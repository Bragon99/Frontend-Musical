import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link to="/" className="navbar-brand">StreamWise</Link>
      <div>
        <Link to="/dashboard" className="btn btn-outline-light mx-1">Dashboard</Link>
        <Link to="/favoritos" className="btn btn-outline-light mx-1">Favoritos</Link>
        <Link to="/usuarios" className="btn btn-outline-light mx-1">Usuarios</Link>
      </div>
    </nav>
  );
}

export default Navbar;
