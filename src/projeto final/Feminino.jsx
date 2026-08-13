import React, { useState } from 'react';
import { Link } from "react-router-dom";

export default function Feminino() {
  // Calçados Femininos Adidas
  const shoes = [
    {
      id: 1,
      name: 'Samba OG Feminino',
      category: 'Estilo Retrô',
      price: 699.99,
      oldPrice: 799.99,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4LnGHBLEx6MTTO7rVnrnBDEfGB1c9_vttyOUuzCGsWA&s',
      colors: ['#FFFFFF', '#000000', '#D4AF37'],
      description: 'Ícone retrô, design icônico e versátil para todas as ocasiões.'
    },
    {
      id: 2,
      name: 'Campus 00s',
      category: 'Moda Urbana',
      price: 549.99,
      oldPrice: null,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQLe6z2CQ46rclSfSvaMvW8WfZtXdBrKZq3jw9mCgIFA&s=10',
      colors: ['#F8C8DC', '#FFFFFF', '#90EE90'],
      description: 'Estética Y2K, visual volumoso e cheio de personalidade.'
    },
    {
      id: 3,
      name: 'Ultraboost Light W',
      category: 'Corrida & Conforto',
      price: 849.99,
      oldPrice: 949.99,
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=300&fit=crop',
      colors: ['#FF69B4', '#FFFFFF', '#87CEEB'],
      description: 'Amortecimento leve e macio, conforto o dia inteiro.'
    },
    {
      id: 4,
      name: 'Grand Court 2.0',
      category: 'Casual & Dia a Dia',
      price: 379.99,
      oldPrice: null,
      image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQweqehJJIz01e2-oq5JVXNuc-dcgocgVRn8PUcpl5_1F4WIB7TdVvvO5P-yk-Plzj6_2Y-IfAkasUqhXfYQoK7jVffcfysUFv27ZKJ0OECTWC8woVRj2Opmg&usqp=CAc',
      colors: ['#FFFFFF', '#F0F8FF', '#FFC0CB'],
      description: 'Clássico inspirado no tênis de quadra, leve e super confortável.'
    }
  ];

  const [selectedShoe, setSelectedShoe] = useState(null);
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    setCart([...cart, shoe]);
    alert(`${shoe.name} adicionado ao carrinho! 🛒`);
  };

  const formatPrice = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="adidas-container">
      <header className="adidas-header">
        <h1>Calçados Femininos Adidas</h1>
        <p>Estilo, conforto e tecnologia em cada passo </p>
        <div className="cart-icon">🛒 {cart.length}</div>
      </header>

      <section className="shoes-grid">
        {shoes.map((shoe) => (
          <div 
            key={shoe.id} 
            className="shoe-card"
            onMouseEnter={() => setSelectedShoe(shoe.id)}
            onMouseLeave={() => setSelectedShoe(null)}
          >
            <div className="shoe-image-container">
              <img 
                src={shoe.image} 
                alt={shoe.name} 
                className="shoe-image"
                loading="lazy"
              />
              {shoe.oldPrice && (
                <span className="promo-badge">
                  -{Math.round(((shoe.oldPrice - shoe.price) / shoe.oldPrice) * 100)}%
                </span>
              )}
            </div>

            <div className="shoe-info">
              <span className="shoe-category">{shoe.category}</span>
              <h3 className="shoe-name">{shoe.name}</h3>
              <p className="shoe-description">{shoe.description}</p>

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

              <div className="price-container">
                {shoe.oldPrice && <span className="old-price">{formatPrice(shoe.oldPrice)}</span>}
                <span className="current-price">{formatPrice(shoe.price)}</span>
              </div>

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