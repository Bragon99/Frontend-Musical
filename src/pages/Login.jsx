import React from "react";

function Login(){
    return (
        <div className="container mt-5">
            <h2>Inicio de Sesion</h2>
            <form>
                <div className="mb-3">
                    <label>Correo</label>
                    <input type="email" className="form-control" placeholder="correo@email.com"/>
                </div>
                <div className="mb-3">
                    <label>Contraseña</label>
                    <input type="password" className="form-control" placeholder="********"/>
                </div>
                <button className="btn btn-primary">Iniciar Sesion</button>
                <button className="btn btn-primary">Registrarse</button>
            </form>
        </div>
    );
}

export default Login;