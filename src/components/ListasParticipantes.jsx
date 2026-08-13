import { useState } from 'react';

export default function ListasParticipantes(){
    const [nomes, setNomes] = useState("");
    const [lista, setLista] = useState([]);

    function adicionar() {
        if (nomes.trim() ==="") return;
        setLista([...lista, nomes]);
        setNomes("");
    }

    return(
        <div>
            <input value={nomes} onChange={(e) => setNomes(e.target.value)} />
            <button onClick={adicionar}>Adicionar</button> 
            <ul>
                {lista.map((item, id) => (
                    <li key={id}style={{listStyle: 'none'}}>{item}</li>))}
                    </ul>
        </div>
    );
}
 