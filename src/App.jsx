import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Cuadro_Mando from "./pages/Cuadro_Mando";
import Contenido from "./pages/Contenido";
import Favoritos from "./pages/Favoritos";
import Usuarios from "./pages/Usuarios";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/dashboard" element={<Cuadro_Mando />} />
        <Route path="/contenido" element={<Contenido />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/usuarios" element={<Usuarios />} />
      </Routes>
    </Router>
  );
}

export default App;
