import React from 'react';
import { motion } from 'framer-motion';
import './CardTypeSelector.css';

const CardTypeSelector = ({ cardTypes, onSelect, loading = false }) => {
  const handleCardSelect = (cardType) => {
    if (loading) return;
    onSelect(cardType);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  if (loading) {
    return (
      <div className="card-type-selector loading">
        <div className="card-types-grid">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="card-type-skeleton">
              <div className="skeleton-emoji"></div>
              <div className="skeleton-text"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="card-type-selector"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="card-types-grid">
        {cardTypes.map((cardType) => (
          <motion.button
            key={cardType.id}
            className="card-type-item"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              y: -5,
              transition: { type: "spring", stiffness: 300, damping: 20 }
            }}
            whileTap={{ 
              scale: 0.95,
              transition: { type: "spring", stiffness: 400, damping: 25 }
            }}
            onClick={() => handleCardSelect(cardType)}
            style={{
              '--card-color': cardType.color
            }}
            aria-label={`Selecionar cartão de ${cardType.name}`}
          >
            <div className="card-type-background">
              <div className="card-type-pattern"></div>
            </div>
            
            <div className="card-type-content">
              <div className="card-type-emoji">
                {cardType.emoji}
              </div>
              <div className="card-type-name">
                {cardType.name}
              </div>
            </div>
            
            <div className="card-type-overlay"></div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default CardTypeSelector;