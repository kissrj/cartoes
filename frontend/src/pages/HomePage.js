import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Gift, Star } from 'lucide-react';
import CardTypeSelector from '../components/CardTypeSelector';
import LoadingSpinner from '../components/LoadingSpinner';
import apiService from '../services/apiService';
import toast from 'react-hot-toast';
import './HomePage.css';

const HomePage = () => {
  const [cardTypes, setCardTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState(null);
  const [generating, setGenerating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadCardTypes();
  }, []);

  const loadCardTypes = async () => {
    try {
      const response = await apiService.getCardTypes();
      setCardTypes(response.data);
    } catch (error) {
      console.error('Erro ao carregar tipos de cartões:', error);
      toast.error('Erro ao carregar tipos de cartões');
      
      // Fallback para tipos padrão
      setCardTypes([
        { id: 'natal', name: 'Natal', emoji: '🎄', color: '#c41e3a' },
        { id: 'pascoa', name: 'Páscoa', emoji: '🐰', color: '#ff6b35' },
        { id: 'dia-das-maes', name: 'Dia das Mães', emoji: '💐', color: '#e91e63' },
        { id: 'aniversario', name: 'Aniversário', emoji: '🎂', color: '#9c27b0' },
        { id: 'dia-dos-namorados', name: 'Dia dos Namorados', emoji: '💕', color: '#e91e63' },
        { id: 'ano-novo', name: 'Ano Novo', emoji: '🎊', color: '#ffc107' },
        { id: 'dia-dos-pais', name: 'Dia dos Pais', emoji: '👨‍👧‍👦', color: '#2196f3' },
        { id: 'formatura', name: 'Formatura', emoji: '🎓', color: '#4caf50' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCardTypeSelect = async (cardType) => {
    setSelectedType(cardType.id);
    setGenerating(true);
    
    try {
      toast.loading('Gerando seu cartão personalizado...', { id: 'generating' });
      
      // Navegar para a página de resultado
      navigate(`/resultado/${cardType.id}`);
      
    } catch (error) {
      console.error('Erro ao gerar cartão:', error);
      toast.error('Erro ao gerar cartão. Tente novamente.', { id: 'generating' });
    } finally {
      setGenerating(false);
      setSelectedType(null);
    }
  };

  if (loading) {
    return (
      <div className="home-loading">
        <LoadingSpinner size="large" />
        <p className="loading-text">Carregando tipos de cartões...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <motion.section 
        className="hero-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.div 
            className="hero-icon"
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            <Sparkles size={48} color="#FFD700" />
          </motion.div>
          
          <h1 className="hero-title">
            Cartões Virtuais com
            <span className="gradient-text"> Inteligência Artificial</span>
          </h1>
          
          <p className="hero-description">
            Crie cartões únicos e personalizados para qualquer ocasião especial.
            Nossa IA gera mensagens tocantes e imagens exclusivas só para você.
          </p>
          
          <div className="hero-features">
            <motion.div 
              className="feature-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Heart size={20} />
              <span>Mensagens Personalizadas</span>
            </motion.div>
            
            <motion.div 
              className="feature-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Gift size={20} />
              <span>Imagens Exclusivas</span>
            </motion.div>
            
            <motion.div 
              className="feature-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Star size={20} />
              <span>Download Gratuito</span>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Card Types Section */}
      <motion.section 
        className="card-types-section"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="section-header">
          <h2 className="section-title">Escolha o Tipo de Cartão</h2>
          <p className="section-description">
            Selecione a ocasião especial e deixe nossa IA criar algo único para você
          </p>
        </div>
        
        <CardTypeSelector
          cardTypes={cardTypes}
          onSelect={handleCardTypeSelect}
          selectedType={selectedType}
          generating={generating}
        />
      </motion.section>

      {/* How it Works Section */}
      <motion.section 
        className="how-it-works-section"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="section-header">
          <h2 className="section-title">Como Funciona</h2>
        </div>
        
        <div className="steps-grid">
          <motion.div 
            className="step-card"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="step-number">1</div>
            <h3>Escolha o Tipo</h3>
            <p>Selecione a ocasião especial para seu cartão</p>
          </motion.div>
          
          <motion.div 
            className="step-card"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="step-number">2</div>
            <h3>IA Cria o Conteúdo</h3>
            <p>Nossa inteligência artificial gera texto e imagem únicos</p>
          </motion.div>
          
          <motion.div 
            className="step-card"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="step-number">3</div>
            <h3>Personalize e Baixe</h3>
            <p>Ajuste as cores e faça o download do seu cartão</p>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;