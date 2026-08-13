import React from 'react';
import { Link } from 'react-router-dom';

export default function PaginaInicial() {
  return (
    <div className="home-page">
      {/* Barra de Navegação */}
      
      {/* Seção Principal com Imagens */}
      <section className="hero" id="inicio">
        <div className="hero-images">
          <div className="hero-img-card">
            <img src="https://i.pinimg.com/564x/c0/11/b9/c011b99bfe2ba21f74d58d4adce87947.jpg" alt="Pessoa usando tênis Adidas" />
          </div>
          <div className="hero-img-card">
            <img src="https://hypnotique.com.br/wp-content/uploads/2023/01/samba_15.jpeg" alt="Estilo com tênis Adidas" />
          </div>
          <div className="hero-img-card">
            <img src="https://authenticfeet.vtexassets.com/arquivos/ids/475818-800-800?v=638593194886030000&width=800&height=800&aspect=true" alt="Conforto e estilo Adidas" />
          </div>
        </div>
        <div className="hero-content">
          <h2>Impossível não sentir</h2>
          <p>Estilo, tecnologia e paixão em cada passo.</p>
          
        </div>
      </section>

      {/* Seção Sobre a Marca */}
      <section className="about-section" id="sobre">
        <h3 className="section-title">Sobre a Adidas</h3>
        <div className="about-content">
          <div className="about-text">
            <p>
              A <strong>Adidas</strong> é uma das marcas de artigos esportivos mais reconhecidas do mundo. 
              Fundada em 1949 na Alemanha, por Adolf Dassler, carrega em sua essência a paixão pelo esporte, 
              a inovação constante e o compromisso com o desempenho e o estilo.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}