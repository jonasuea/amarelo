import { useState } from 'react';

export default function ContadorDuplo() {
    const [numero, setNumero] = useState(0);

    function incrementar() {
        setNumero(numero + 1);                
    }
    function decrementar() {
        setNumero(numero - 1);
    }
    return (
        <div className='contador'>
            <h2>Total: {numero}</h2>           
            <button onClick={incrementar}>Somar + 1</button>
            <button onClick={decrementar}>Diminui - 1</button>
        </div>
    );
}