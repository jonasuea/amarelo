export default function Cracha(pronps) {
    return (
        <div>                
            <div className="cracha">               
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxhMWSGz5JWsetFxh11E8S7Y7DqUDWxZQKD1LhHKa8lPGC8kAUOVpr2hM&s=10"></img>
                <h3>Nome: {pronps.nome}</h3>
                <h3>Função: {pronps.cargo}</h3>
                <h3>Salario: {pronps.salario}</h3>
                <h3>Tel: {pronps.tel}</h3>
            </div>
        </div>
    );
}