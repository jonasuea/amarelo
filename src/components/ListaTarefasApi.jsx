import { useState, useEffect } from 'react';

export default function ListaTarefasApi() {
    const [tarefas, setTarefas] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos")
        .then(res => res.json())
        .then(dados => setTarefas(dados.slice(0, 5)));
    }, []);
    return (
        <div >
            <ul>
                 {tarefas.map((tarefa) => (
                    <li key={tarefa.id} style={{listStyle: 'none',  color: tarefa.completo ? 'green' : 'red' }}>                              
                        <h3>{tarefa.title}</h3>                        
                    </li>
                ))}
            </ul>
        </div>
    );
}