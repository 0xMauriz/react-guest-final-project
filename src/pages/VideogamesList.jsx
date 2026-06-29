import { useState, useEffect } from "react"
import VideogamesCard from "./VideogamesCard"
import axios from "axios";

function VideogamesList() {

    const [videogames, setVideogames] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:8080/api/videogiochi")
            .then(res => setVideogames(res.data))
            .catch(err => console.error(err));

    }, []);

    return (

        <>
            <div className='d-flex flex-wrap justify-content-around'>
                {videogames.map(videogame => (
                    <VideogamesCard
                        key={videogame.id}
                        id={videogame.id}
                        titolo={videogame.titolo}
                        immagine={videogame.immagine}
                        prezzo={videogame.prezzo}
                        sviluppatore={videogame.sviluppatore}
                        editore={videogame.editore}
                        dataDiUscita={videogame.dataDiUscita}
                        classificazionePEGI={videogame.classificazionePEGI}
                        descrizione={videogame.descrizione}
                        piattaforme={videogame.piattaforme} />
                ))}
            </div>
        </>

    )

}

export default VideogamesList;