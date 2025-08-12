import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Home, ArrowLeft } from 'lucide-react';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <Sparkles className="logo-icon" />
          <span className="logo-text">Cartões AI</span>
        </Link>

        {/* Navigation */}
        <nav className="header-nav">
          {!isHomePage ? (
            <Link to="/" className="nav-button nav-back">
              <ArrowLeft size={20} />
              <span>Voltar</span>
            </Link>
          ) : (
            <Link to="/" className="nav-button nav-home">
              <Home size={20} />
              <span>Início</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;