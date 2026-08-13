export default function({dados}) {   
    return(
        <div className="carroCard">
            <h3>Modelo:{dados.modelo}</h3>
            <h3>Ano:{dados.ano}</h3>
        </div>
    );   
}