import { useState } from 'react';

export default function ListaCompras() {
    const [produto, setProduto] = useState("");
    const [carrinho, setCarrinho] = useState([]);

    function adicionar() {
        setCarrinho([...carrinho, produto]);
        setProduto("");
    }

    return(
        <div className='listaCompras'>
            <input value={produto} onChange={(e) => setProduto(e.target.value)} />
            <button onClick={adicionar}>Adicionar</button>
            <ul style={{listStyle: "none"}}>{carrinho.map((it) => <li>{it}</li>)}</ul>
        </div>
    );   
}