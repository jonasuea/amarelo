export default function Boletim ({ nome, disciplina, n1, n2, n3, n4,}) {

    function media(media) {
        return (n1+n2+n3+n4) / 4;
    }
    return (
        <div className="container">
            <div className="boletim">
                <p><strong>Nome:</strong> {nome}</p> 
                <p><strong>Disciplina:</strong> {disciplina}</p>              
                <p><strong>N1:</strong> {n1}</p>
                <p><strong>N2:</strong> {n2}</p>
                <p><strong>N3:</strong> {n3}</p>
                <p><strong>N4:</strong> {n4}</p>

                <p><strong>Média:</strong> {media(media).toFixed(2)}</p>

                <p><strong>Situação:</strong> {media(media) >= 7 ? "Aprovado" : "Reprovado"}</p>
            </div>
        </div>
    );
}