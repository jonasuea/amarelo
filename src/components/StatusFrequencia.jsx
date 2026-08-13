export default function StatusFrequencia({nome, porcentagem}) {
   
    return(
        <div>
            <p><strong>Nome:</strong> {nome}</p>
            <p><strong>Situação: </strong>{porcentagem >= 75 ? "Aprovado por frequência✅" : "Reprovado por frequência❌"}</p>
        </div>
    );
}