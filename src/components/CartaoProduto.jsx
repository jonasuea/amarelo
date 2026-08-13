export default function CartaoProduto ({produto}) {
    
    return (        
        <div className="produto">
            {produto.map((produto) => (
            <div nome={produto.nome} preco={produto.preco} emEstoque={produto.emEstoque}>
                <h2>Nome do Produto: {produto.nome}</h2>
                <p>Preço: R${produto.preco}</p>
                <p>Estoque {produto.emEstoque ? "Disponível" : "Esgotado"}</p>                      
            </div>            
            ))}
        </div>
    );
}