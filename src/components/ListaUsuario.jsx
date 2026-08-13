import { useState, useEffect } from 'react';

export default function ListaUsuario() {
    const [artigo, setArtigo] = useState([]);

    useEffect(() => {
        fetch("https://api.nasa.gov/planetary/apod?api_key=c9lAOa6PrNgET6cKInC3GyeLAG6fUslZK2REVV4w")
        .then(res => res.json())
        .then(dados => setArtigo(dados));
    }, []);
    return (
        <div className='listaUsuario'>
            <ul>
                {console.log(artigo)}
                {artigo && (
                    <li>
                        <h2>{artigo.title}</h2>
                        <img src={artigo.url} alt={artigo.title}></img>
                        <p>{artigo.explanation}</p>
                    </li>
                )}
                
            </ul>
        </div>
    );
}