import React from "react";
import CartaoCurso from "./components/CartaoCurso";
import StatusFrequencia from "./components/StatusFrequencia";
import ListaTarefasApi from "./components/ListaTarefasApi";
import ListasParticipantes from "./components/ListasParticipantes";
import CartaoProduto from "./components/CartaoProduto";

export default function App() {
    const produto= [{nome: "Carro", preco: 49.99, emEstoque: true}];
   
    return (
        <div className="appProva">
            <h1>Avaliação de Font-End</h1>
            <hr/>
            <CartaoCurso titulo='Font-End' instrutor='Jonas' horas={10} />
            <CartaoCurso titulo='React' instrutor='J onas' horas={20}/>
            <hr/>
            <StatusFrequencia nome='Juliana' porcentagem={79}/>
            <hr/>
            <ListasParticipantes />
            <hr/>           
            <CartaoProduto produto={produto}/>
            <hr/>
             <ListaTarefasApi />
            <hr/>            
        </div>
    );
}