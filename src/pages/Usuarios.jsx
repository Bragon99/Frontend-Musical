import React from "react";

function Usuarios() {
    return(
        <div className="container mt-5">
            <h2>Administracion de Usuarios</h2>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>ID</th>
                        <th>ID</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Juan</td>
                        <td>Juan@email.com</td>
                        <td>
                            <button className="btn btn-sm btn-info">Editar</button>
                            <button className="btn btn-sm btn-info">Eliminar</button>
                        </td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Maria</td>
                        <td>Maria@email.com</td>
                        <td>
                            <button className="btn btn-sm btn-info">Editar</button>
                            <button className="btn btn-sm btn-info">Eliminar</button>
                        </td>
                    </tr>
                </tbody>
            </table>
            <button className="btn btn-success">Crear Usuario</button>
        </div>
    );
}

export default Usuarios;