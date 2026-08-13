import { useState } from 'react';

export default function CadastroAluno() {
    const [id, setId] = useState("");
    const [nome, setNome] = useState("");
    const [curso, setCurso] = useState("");
    const [nota1, setNota1] = useState("");
    const [nota2, setNota2] = useState("");
    const [nota3, setNota3] = useState("");
    const [nota4, setNota4] = useState("");

    function cadastroAluno() {
        const aluno = {
            id: { id },
            nome: nome,
            curso: curso,
        }
    }

    return(
        <div className='cadastroAluno'>
            <p>ID: 1</p>
            <input placeholder='Nome' onChange={(e) => setNome(e.target.value)}/>
            <input placeholder='Curso' onChange={(e) => setCurso(e.target.value)}/>
            <input placeholder='Nota 1' onChange={(e) => setNota1(e.target.value)}/>
            <input placeholder='Nota 2' onChange={(e) => setNota2(e.target.value)}/>
            <input placeholder='Nota 3' onChange={(e) => setNota3(e.target.value)}/>
            <input placeholder='Nota 4' onChange={(e) => setNota4(e.target.value)}/>
            <p>Aluno: {nome} - Curso</p>
        </div>
    );
}