export default function Produto ({produto}) {
    
    return (        
        <div className="produto">
            {produto.map((produto) => (
            <div Key={produto.id} nome={produto.nome} preco={produto.preco}>
            <h3>Produto: {produto.id}</h3>
            <p>Nome: {produto.nome}</p>
            <p>Preço: {produto.preco}</p>
            </div>
            ))}
        </div>
    );
}
