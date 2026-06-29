import { Link } from "react-router-dom";

function Homepage() {

    return (

        <>

            <section className="bg-dark text-white min-vh-100 d-flex align-items-center">

                <div className="container">

                    <div className="row align-items-center">


                        <div className="col-lg-7">


                            <h1 className="display-2 fw-bold fs-1">
                                The videogame center
                            </h1>


                            <h2 className="mb-4">
                                Il tuo spazio dedicato al mondo dei videogiochi
                            </h2>


                            <p className="lead text-secondary">

                                Esplora il nostro catalogo,
                                scopri nuovi titoli e trova il videogioco
                                perfetto per la tua piattaforma.

                            </p>


                            <Link to="/videogiochi" className="btn btn-primary btn-lg mt-3">
                                Scopri il catalogo
                            </Link>


                        </div>



                        <div className="col-lg-5 text-center">


                            <div className="p-5 rounded shadow" style={{
                                background: "linear-gradient(135deg, #1b1b1b, #343a40)"
                            }}
                            >

                                <h1 style={{ fontSize: "100px" }}>
                                    🎮
                                </h1>

                                <h3>
                                    Play. Explore. Enjoy.
                                </h3>

                            </div>


                        </div>


                    </div>

                </div>


            </section>



            <section className="container py-5">


                <div className="text-center mb-5">


                    <h2 className="fw-bold">
                        Tutto il gaming in un unico posto
                    </h2>


                    <p className="text-muted">
                        Gestisci, consulta e scopri videogiochi e piattaforme.
                    </p>


                </div>



                <div className="row g-4">


                    <div className="col-md-4">

                        <div className="card h-100 shadow-sm p-4 text-center">

                            <h1>
                                🕹️
                            </h1>

                            <h4>
                                Ampia scelta
                            </h4>

                            <p>
                                Un catalogo organizzato con tutti i tuoi titoli preferiti.
                            </p>

                        </div>

                    </div>




                    <div className="col-md-4">

                        <div className="card h-100 shadow-sm p-4 text-center">

                            <h1>
                                🚀
                            </h1>

                            <h4>
                                Facile da usare
                            </h4>

                            <p>
                                Cerca e consulta le informazioni dei giochi in pochi secondi.
                            </p>

                        </div>

                    </div>




                    <div className="col-md-4">

                        <div className="card h-100 shadow-sm p-4 text-center">

                            <h1>
                                ⭐
                            </h1>

                            <h4>
                                Sempre aggiornato
                            </h4>

                            <p>
                                Scopri nuove uscite e piattaforme disponibili.
                            </p>

                        </div>

                    </div>


                </div>


            </section>



            <section className="bg-primary text-white py-5">


                <div className="container text-center">


                    <h2>
                        Pronto a iniziare?
                    </h2>


                    <p className="mb-4">
                        Entra nello store e guarda tutti i videogiochi disponibili.
                    </p>


                    <Link
                        to="/videogiochi"
                        className="btn btn-light btn-lg"
                    >
                        Vai ai videogiochi
                    </Link>


                </div>


            </section>


        </>

    )

}

export default Homepage;