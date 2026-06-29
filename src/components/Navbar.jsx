function Navbar() {

    return (

        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid d-flex justify-content-start">
                    <a className="navbar-brand" href="/">The videogame center</a>
                    <a className="navbar-brand mx-2" href="/videogiochi">Catalogo dei giochi</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                        aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                </div>
            </nav>

        </>

    )

}

export default Navbar;