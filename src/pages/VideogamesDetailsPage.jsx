import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function VideogamesDetailsPage() {

    const { id } = useParams();

    const [videogame, setVideogame] = useState({
        piattaforme: []
    })

    useEffect(() => {
        axios.get(`http://localhost:8080/api/videogiochi/${id}`)
            .then(res => setVideogame(res.data))
            .catch(err => console.error(err))
    }, []);

    return (
        <>
            <div className="d-flex justify-content-around p-5">

                <div className="card bg-dark text-white shadow-lg border-0 w-50"
                >

                    <img src={`http://localhost:8080${videogame.immagine}`} alt={videogame.titolo} className="card-img-top p-4" style={{ height: "500px", objectFit: "contain" }}
                    />


                    <div className="card-body">

                        <h2 className="card-title fw-bold fs-3">
                            {videogame.titolo}
                        </h2>


                        <hr className="text-white" />


                        <p className="text-light">
                            <span className="fw-bold">Sviluppatore:</span> {videogame.sviluppatore}
                        </p>

                        <p className="text-light">
                            <span className="fw-bold">Editore:</span> {videogame.editore}
                        </p>

                        <p className="text-light">
                            <span className="fw-bold">Classificazione PEGI:</span> {videogame.classificazionePEGI}
                        </p>

                        <p className="text-light">
                            <span className="fw-bold">Data di uscita:</span> {videogame.dataDiUscita}
                        </p>


                        <h5 className="mt-4 fw-bold">
                            Descrizione
                        </h5>

                        <p className="text-secondary">
                            {videogame.descrizione}
                        </p>


                        <h4 className="text-warning fw-bold mt-4">
                            {videogame.prezzo} €
                        </h4>


                        <p className="mt-4 mb-1 fw-bold">
                            Disponibile per:
                        </p>

                        <p className="text-info">
                            {videogame.piattaforme.map((piattaforma, index) =>
                                index === videogame.piattaforme.length - 1
                                    ? piattaforma.nome
                                    : piattaforma.nome + " • "
                            )}
                        </p>

                    </div>

                </div>

            </div >


        </>

    )

}

export default VideogamesDetailsPage;