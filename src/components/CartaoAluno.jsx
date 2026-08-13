export default function CartaoAluno(pronps) {
    return (
        <div className="cartaoAluno">
            <h3>Aluno: {pronps.nome}</h3>
            <p>Série: {pronps.serie}</p>           
        </div>
    );
}