import React from "react";

function Favoritos(){
    return (
        <div className="container mt-5">
            <h2>Favoritos</h2>
            <div className="mb-3">
                <button className="btn btn-secondary">Musica</button>
                <button className="btn btn-secondary">Peliculas</button>
            </div>
            <ul className="list-group">
                <li className="list-group-item">Favorito 1</li>
                <li className="list-group-item">Favorito 2</li>
                <li className="list-group-item">Favorito 3</li>
            </ul>
        </div>
    );
}

export default Favoritos;