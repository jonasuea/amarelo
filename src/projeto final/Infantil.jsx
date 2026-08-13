import React, { useState } from 'react';

export default function Infantil() {
  // Dados dos calçados masculinos Adidas
  const shoes = [
       {
    id: 1,
    name: 'Gazelle Infantil',
    category: 'Estilo Retrô',
    price: 399.99,
    oldPrice: 449.99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSigZeD-wFbs8O5-l-v2A-tO8aJ5mzQ1e-SaadZe4sRGw&s=10',
    colors: ['#FF69B4', '#FFFFFF', '#98FB98'],
    description: 'Clássico em cores divertidas, macio e fácil de combinar.'
  },
  {
    id: 2,
    name: 'Grand Court 3.0 Menina',
    category: 'Casual Escolar',
    price: 279.99,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRorNYt46mlddY3Iae1Dd5j3Z6eo7NnRIl2XRNk1Oc8GQ&s=10',
    colors: ['#FFFFFF', '#FFC0CB', '#87CEFA'],
    description: 'Inspirado no tênis de quadra, com detalhes em renda e brilho.'
  },
  {
    id: 3,
    name: 'Predator Club Infantil',
    category: 'Futebol',
    price: 349.99,
    oldPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=400&h=300&fit=crop',
    colors: ['#000000', '#1976D2', '#FFAB00'],
    description: 'Cabedal com textura de aderência, ótimo domínio de bola na quadra.'
  },
  {
    id: 4,
    name: 'Grand Court 3.0 Menino',
    category: 'Casual & Escolar',
    price: 249.99,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=300&fit=crop',
    colors: ['#FFFFFF', '#263238', '#1976D2'],
    description: 'Design clássico inspirado no tênis de quadra, combina com tudo!'
  }
];

  const [selectedShoe, setSelectedShoe] = useState(null);
  const [cart, setCart] = useState([]);

  // Adicionar ao carrinho
  const addToCart = (shoe) => {
    setCart([...cart, shoe]);
    alert(`${shoe.name} adicionado ao carrinho! 🛒`);
  };

  // Formatar preço em moeda brasileira
  const formatPrice = (value) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="adidas-container">
      {/* Cabeçalho */}
      <header className="adidas-header">
        <h1>Calçados Infantil Adidas</h1>
        <p>Estilo, tecnologia e desempenho em cada passo</p>
        <div className="cart-icon">🛒 {cart.length}</div>
      </header>

      {/* Grade de Produtos */}
      <section className="shoes-grid">
        {shoes.map((shoe) => (
          <div 
            key={shoe.id} 
            className="shoe-card" 
            onMouseEnter={() => setSelectedShoe(shoe.id)} 
            onMouseLeave={() => setSelectedShoe(null)}
          >
            {/* Imagem e Etiqueta de Promoção */}
            <div className="shoe-image-container">
              <img src={shoe.image} alt={shoe.name} className="shoe-image" />
              {shoe.oldPrice && (
                <span className="promo-badge">
                  -{Math.round(((shoe.oldPrice - shoe.price) / shoe.oldPrice) * 100)}%
                </span>
              )}
            </div>

            {/* Informações do Produto */}
            <div className="shoe-info">
              <span className="shoe-category">{shoe.category}</span>
              <h3 className="shoe-name">{shoe.name}</h3>
              <p className="shoe-description">{shoe.description}</p>

              {/* Cores Disponíveis */}
              <div className="colors-container">
                {shoe.colors.map((color, i) => (
                  <span 
                    key={i} 
                    className="color-dot" 
                    style={{ 
                      backgroundColor: color, 
                      border: color === '#FFFFFF' ? '1px solid #ccc' : 'none' 
                    }} 
                  />
                ))}
              </div>

              {/* Preços */}
              <div className="price-container">
                {shoe.oldPrice && <span className="old-price">{formatPrice(shoe.oldPrice)}</span>}
                <span className="current-price">{formatPrice(shoe.price)}</span>
              </div>

              {/* Botão de Compra */}
              <button 
                className={`buy-btn ${selectedShoe === shoe.id ? 'active' : ''}`} 
                onClick={() => addToCart(shoe)}
              >
                Adicionar ao Carrinho
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
