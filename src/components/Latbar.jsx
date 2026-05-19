import React from "react";
import { Link } from "react-router-dom";

function Latbar() {
  return (
    <div className="bg-light p-3" style={{ width: "200px", minHeight: "100vh" }}>
      <h5>Menú</h5>
      <ul className="list-unstyled">
        <li><Link to="/dashboard">Inicio</Link></li>
        <li><Link to="/contenido">Contenido</Link></li>
        <li><Link to="/favoritos">Favoritos</Link></li>
        <li><Link to="/usuarios">Usuarios</Link></li>
      </ul>
    </div>
  );
}

export default Latbar;
