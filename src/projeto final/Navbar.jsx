import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="navbar-header">
            <div className="logo">
          <img src="https://1000logos.net/wp-content/uploads/2016/10/Adidas-Logo-tumb.png" alt="" />
        </div>   
      {/* Botão do Menu Hambúrguer */}
      <button className="hamburger-icon" onClick={toggleMenu} aria-label="Abrir menu">
        <span className={isOpen ? 'bar open' : 'bar'}></span>
        <span className={isOpen ? 'bar open' : 'bar'}></span>
        <span className={isOpen ? 'bar open' : 'bar'}></span>
      </button>

      {/* Lista de Navegação */}
      <nav className={`nav-links ${isOpen ? 'active' : ''}`}>
          
        <NavLink to="/" onClick={toggleMenu}>Página Inicial</NavLink>
        <NavLink to="/Masculino" onClick={toggleMenu}>Masculino</NavLink>
        <NavLink to="/Feminino" onClick={toggleMenu}>Feminino</NavLink>
        <NavLink to="/Infantil" onClick={toggleMenu}>Infantil</NavLink>
      </nav>
    </header>
  );
}
