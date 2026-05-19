import React from "react";

function Cuadro_Mando(){
    return(
        <div className="container mt-4">
            <nav className="nav nav-tabs">
                <a className="nav-link active">Inicio</a>
                <a className="nav-link active">Peliculas</a>
                <a className="nav-link active">Musica</a>
                <a className="nav-link active">Favoritos</a>
                <a className="nav-link active">Perfil</a>
            </nav>

            <div className="mt-3">
                <input type="text" className="form-control" placeholder="Buscar..."/>
            </div>

            <div className="row mt-4">
                <div className="col md-4"> Pelicula</div>
                <div className="col md-4"> Pelicula</div>
                <div className="col md-4"> Album Musical</div>
            </div>
        </div>
    )
}

export default Cuadro_Mando;
