export default function Perfil() {
    const nome = 'Juliana';

    function mostrarAlerta(){
        alert("Estudante matriculado!");
    }
    return (
        <div className="perfil">
            <h3>Aluno: {nome}</h3>
            <button onClick={mostrarAlerta}>Verificar</button>
        </div>
    );
}