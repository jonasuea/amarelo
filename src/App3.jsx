import React from "react";
import HeaderEscola from "../../revisao/HeaderEscola";
import CartaoNotas from "../../revisao/CartaoNotas";
import CardDiciplina from "../../revisao/CardDiciplina";
import "./components/style2.css";
import BoletimStatus from "../../revisao/BoletimStatus";
import ListaLinguagem from "../../revisao/ListaLinguagem";
import Contador from "../../revisao/Contador";

export default function App() {
    return (
        <div className="app">
            <ListaLinguagem/>
            <BoletimStatus/>
            <HeaderEscola/>             
            <CartaoNotas/>            
            <CardDiciplina nome="Front-End" cargaHoraria="40hrs"/>
            <Contador/>
        </div>       
    );
}
