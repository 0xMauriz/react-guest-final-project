import { Link } from "react-router-dom";

function Footer() {

    return (

        <footer className="bg-dark text-light mt-5">

            <div className="container py-5">

                <div className="row">

                    <div className="col-lg-4 mb-4">

                        <h3 className="fw-bold">
                            🎮 GameHub
                        </h3>

                        <p className="text-secondary">
                            Il tuo catalogo online dedicato al mondo dei videogiochi.
                            Scopri nuovi titoli e consulta le piattaforme disponibili.
                        </p>

                    </div>

                    <div className="col-lg-4 mb-4">

                        <h5>
                            Navigazione
                        </h5>

                        <ul className="list-unstyled mt-3">

                            <li className="mb-2">
                                <Link to="/" className="text-decoration-none text-secondary"
                                >
                                    Home
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/videogiochi" className="text-decoration-none text-secondary"
                                >
                                    Videogiochi
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/about-us" className="text-decoration-none text-secondary"
                                >
                                    Chi siamo?
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/contact-us" className="text-decoration-none text-secondary"
                                >
                                    Serve aiuto? Contattaci
                                </Link>
                            </li>

                        </ul>

                    </div>

                    <div className="col-lg-4 mb-4">

                        <h5>
                            Informazioni
                        </h5>

                        <p className="text-secondary mt-3 mb-1">
                            Progetto realizzato con:
                        </p>

                        <p className="text-secondary">
                            React • Spring Boot • MySQL • Bootstrap
                        </p>

                    </div>

                </div>

                <hr className="border-secondary" />

                <div className="d-flex justify-content-between flex-wrap">

                    <span className="text-secondary">
                        © 2026 GameHub. Tutti i diritti riservati.
                    </span>

                </div>

            </div>

        </footer>

    )

}

export default Footer;