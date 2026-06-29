function AboutUs() {

    return (

        <>

            <section className="bg-dark text-white py-5">

                <div className="container">

                    <div className="row align-items-center">


                        <div className="col-lg-7">

                            <h1 className="display-4 fw-bold">
                                Chi siamo
                            </h1>


                            <p className="lead text-secondary mt-4">

                                Benvenuto su GameHub, il punto di riferimento
                                per scoprire il mondo dei videogiochi.

                            </p>


                            <p className="text-secondary">

                                Il nostro obiettivo è creare uno spazio semplice
                                dove poter consultare informazioni sui videogiochi,
                                sulle piattaforme disponibili e sulle caratteristiche
                                dei tuoi titoli preferiti.

                            </p>


                        </div>



                        <div className="col-lg-5 text-center">


                            <div
                                className="p-5 rounded shadow"
                                style={{
                                    background:
                                        "linear-gradient(135deg, #212529, #343a40)"
                                }}
                            >

                                <div style={{ fontSize: "90px" }}>
                                    🎮
                                </div>


                                <h3 className="mt-3">
                                    GameHub
                                </h3>


                                <p className="text-secondary mb-0">
                                    Play • Discover • Enjoy
                                </p>


                            </div>


                        </div>


                    </div>

                </div>


            </section>




            <section className="container py-5">


                <div className="row g-4">


                    <div className="col-md-4">

                        <div className="card shadow-sm h-100 p-4 text-center">

                            <h2>
                                🎯
                            </h2>

                            <h4>
                                La nostra missione
                            </h4>

                            <p className="text-muted">

                                Rendere la ricerca dei videogiochi
                                più semplice e piacevole.

                            </p>

                        </div>

                    </div>




                    <div className="col-md-4">

                        <div className="card shadow-sm h-100 p-4 text-center">

                            <h2>
                                🕹️
                            </h2>

                            <h4>
                                Passione gaming
                            </h4>

                            <p className="text-muted">

                                Amiamo il mondo videoludico
                                e tutto ciò che lo circonda.

                            </p>

                        </div>

                    </div>




                    <div className="col-md-4">

                        <div className="card shadow-sm h-100 p-4 text-center">

                            <h2>
                                🚀
                            </h2>

                            <h4>
                                In continua crescita
                            </h4>

                            <p className="text-muted">

                                Un catalogo che cresce insieme
                                alle nuove uscite.

                            </p>

                        </div>

                    </div>


                </div>


            </section>




            <section className="bg-primary text-white py-5">

                <div className="container text-center">

                    <h2>
                        Scopri il nostro catalogo
                    </h2>

                    <p>
                        Trova il tuo prossimo videogioco preferito.
                    </p>


                    <a
                        href="/videogiochi"
                        className="btn btn-light"
                    >
                        Vai ai videogiochi
                    </a>


                </div>

            </section>


        </>

    )

}

export default AboutUs;