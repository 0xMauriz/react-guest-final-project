function ContactPage() {

    return (

        <>

            <section className="bg-dark text-white py-5">

                <div className="container text-center">


                    <h1 className="display-4 fw-bold">
                        Contattaci
                    </h1>


                    <p className="lead text-secondary mt-3">

                        Hai bisogno di informazioni?
                        Siamo qui per aiutarti.

                    </p>


                </div>

            </section>



            <section className="container py-5">


                <div className="row g-4 d-flex justify-content-around">

                    <div className="col-lg-5">


                        <div className="card shadow-sm p-4 h-100">


                            <h3 className="fw-bold mb-4">
                                📬 Informazioni
                            </h3>


                            <p>
                                <strong>Email</strong>
                                <br />
                                support@gamehub.it
                            </p>


                            <p>
                                <strong>Telefono</strong>
                                <br />
                                +39 000 000 0000
                            </p>


                            <p>
                                <strong>Orari</strong>
                                <br />
                                Lun - Ven: 9:00 - 18:00
                            </p>


                            <p className="text-muted">

                                Il nostro team è disponibile per
                                domande, suggerimenti e segnalazioni.

                            </p>


                        </div>


                    </div>


                </div>


            </section>


        </>

    )

}

export default ContactPage;