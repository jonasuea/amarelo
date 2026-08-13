import { useState, useEffect } from 'react';

export default function TituloAba() {
    const [cliques, setCliques] = useState(0);

    useEffect(() => {
        document.title = `Clicou $(cliques) vezes`;
    }, [cliques]);

    return(
        <div className='tituloAba'>
            <button onClick={() => setCliques(cliques + 1)}>
                Clicar ({cliques})
            </button>
        </div>
    );
}