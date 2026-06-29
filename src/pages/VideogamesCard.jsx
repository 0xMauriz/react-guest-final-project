function VideogamesCard(props) {

    const { id, titolo, immagine, prezzo, sviluppatore, editore, dataDiUscita, classificazionePEGI, descrizione, piattaforme } = props


    return (

        <a href={`http://localhost:5173/videogiochi/${id}`} className="card bg-dark text-white text-decoration-none shadow-lg border-0 m-3" style={{ width: "18rem", transition: "0.25s" }}
        >

            <img src={`http://localhost:8080${immagine}`} className="card-img-top p-3" alt={titolo} style={{ height: "320px", objectFit: "contain" }}
            />

            <div className="card-body d-flex flex-column">

                <h5 className="card-title fw-bold">
                    {titolo}
                </h5>

                <p
                    className="card-text text-secondary"
                    style={{
                        minHeight: "80px"
                    }}
                >
                    {descrizione}
                </p>

                <hr />

                <h4 className="text-warning fw-bold">
                    {prezzo} €
                </h4>

                <small className="text-light mt-2">
                    Disponibile per:
                </small>

                <small className="text-info">
                    {piattaforme.map((p, index) =>
                        index === piattaforme.length - 1
                            ? p.nome
                            : p.nome + " • "
                    )}
                </small>

            </div>

        </a>

    );

}

export default VideogamesCard;