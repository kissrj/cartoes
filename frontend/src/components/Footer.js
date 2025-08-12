import React from 'react';
import { Heart, Sparkles, Github, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo">
              <Sparkles className="footer-logo-icon" />
              <span className="footer-logo-text">Cartões AI</span>
            </div>
            <p className="footer-description">
              Crie cartões virtuais únicos e personalizados com o poder da inteligência artificial.
            </p>
          </div>

          {/* Features Section */}
          <div className="footer-section">
            <h3 className="footer-title">Recursos</h3>
            <ul className="footer-list">
              <li>Geração de texto com IA</li>
              <li>Imagens personalizadas</li>
              <li>Download em alta qualidade</li>
              <li>Compartilhamento fácil</li>
            </ul>
          </div>

          {/* Card Types Section */}
          <div className="footer-section">
            <h3 className="footer-title">Tipos de Cartões</h3>
            <ul className="footer-list">
              <li>🎄 Natal</li>
              <li>🐰 Páscoa</li>
              <li>💐 Dia das Mães</li>
              <li>🎂 Aniversário</li>
              <li>💕 Dia dos Namorados</li>
              <li>🎊 Ano Novo</li>
              <li>👨‍👧‍👦 Dia dos Pais</li>
              <li>🎓 Formatura</li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="footer-section">
            <h3 className="footer-title">Contato</h3>
            <div className="footer-contact">
              <a href="mailto:contato@cartoesai.com" className="footer-contact-item">
                <Mail size={18} />
                <span>contato@cartoesai.com</span>
              </a>
              <a href="https://github.com" className="footer-contact-item" target="_blank" rel="noopener noreferrer">
                <Github size={18} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>
              © {currentYear} Cartões AI. Feito com{' '}
              <Heart className="heart-icon" size={16} />{' '}
              para espalhar alegria.
            </p>
          </div>
          
          <div className="footer-tech">
            <span className="tech-badge">React</span>
            <span className="tech-badge">Node.js</span>
            <span className="tech-badge">Groq AI</span>
            <span className="tech-badge">Hugging Face</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;