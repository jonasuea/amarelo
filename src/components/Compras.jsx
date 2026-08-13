export default function Compras() {
    const frutas =["Banana", "Maça", "Laranja"];
    return (
        <div className="compras">
            <ul style={{listStyle: "none"}}>
                {frutas.map((frutas, i) =>(
                    <li key={i}>{frutas}</li>
                ))}            
            </ul>
        </div>
    );
}