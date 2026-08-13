import React, { useState } from 'react';

export default function Masculino() {
  // Dados dos calçados masculinos Adidas
  const shoes = [
    { 
      id: 1, 
      name: 'Ultraboost Light', 
      category: 'Corrida', 
      price: 799.99, 
      oldPrice: 899.99, 
      image: 'data:image/webp;base64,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', 
      colors: ['#000000', '#FFFFFF', '#2E86AB'], 
      description: 'Amortecimento leve e responsivo, conforto para longas distâncias.' 
    },
    { 
      id: 2, 
      name: 'Gazelle', 
      category: 'Estilo Casual', 
      price: 449.99, 
      oldPrice: null, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9kseWegE-qGdJQg8vH_Dm-NIhmo-uMzimELg5IqpakA&s=10', 
      colors: ['#1A1A1A', '#D32F2F', '#1976D2'], 
      description: 'Clássico de couro, design icônico e versátil para o dia a dia.' 
    },
    { 
      id: 3, 
      name: 'NMD_R1', 
      category: 'Uso Diário', 
      price: 629.99, 
      oldPrice: 699.99, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpHlr4LZLxooUwVuh-q3jUtmgXwzDCg09qS-myOmyz3g&s=10', 
      colors: ['#121212', '#F5F5F5', '#FF6F00'], 
      description: 'Design moderno com tecnologia Boost, conforto e estilo urbano.' 
    },
    { 
      id: 4, 
      name: 'Predator Accuracy', 
      category: 'Futebol', 
      price: 599.99, 
      oldPrice: null, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ766xIDFMQtU3sKixkSJQ9mXs7PIdm_4ZGtL5_MwF7DQ&s=10', 
      colors: ['#0D47A1', '#E53935', '#FFD600'], 
      description: 'Controle e precisão em campo, cabedal com textura de aderência.' 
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
        <h1>Calçados Masculinos Adidas</h1>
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
