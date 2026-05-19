import React from "react";

function Registro() {
    return (
        <div className="container mt-5">
            <h2>Registro</h2>
            <form>
                <div className="mb-3">
                    <label>Nombre</label>
                    <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                    <label>Correo</label>
                    <input type="email" className="form-control" />
                </div>
                <div className="mb-3">
                    <label>Contraseña</label>
                    <input type="password" className="form-control" />
                </div>
                <div className="mb-3">
                    <label>Confirmar Contraseña</label>
                    <input type="password" className="form-control" />
                </div>
                <button className="btn btn-success">Crear Cuenta</button>
            </form>
        </div>
    );
}

export default Registro;