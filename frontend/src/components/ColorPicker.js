import React, { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import './ColorPicker.css';

const ColorPicker = ({ currentColor, onColorChange, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Cores predefinidas para o texto
  const predefinedColors = [
    { name: 'Branco', value: '#FFFFFF' },
    { name: 'Preto', value: '#000000' },
    { name: 'Azul', value: '#3B82F6' },
    { name: 'Verde', value: '#10B981' },
    { name: 'Vermelho', value: '#EF4444' },
    { name: 'Amarelo', value: '#F59E0B' },
    { name: 'Rosa', value: '#EC4899' },
    { name: 'Roxo', value: '#8B5CF6' },
    { name: 'Laranja', value: '#F97316' },
    { name: 'Cinza', value: '#6B7280' },
    { name: 'Dourado', value: '#D97706' },
    { name: 'Prata', value: '#9CA3AF' }
  ];

  const handleColorSelect = (color) => {
    onColorChange(color);
    setIsOpen(false);
  };

  const togglePicker = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`color-picker ${className}`}>
      <button
        className="color-picker-trigger"
        onClick={togglePicker}
        aria-label="Escolher cor do texto"
      >
        <Palette size={20} />
        <span className="color-preview" style={{ backgroundColor: currentColor }}></span>
        <span className="color-picker-label">Cor do Texto</span>
      </button>

      {isOpen && (
        <>
          <div className="color-picker-overlay" onClick={() => setIsOpen(false)} />
          <div className="color-picker-dropdown">
            <div className="color-picker-header">
              <h3>Escolha a cor do texto</h3>
            </div>
            
            <div className="color-grid">
              {predefinedColors.map((color) => (
                <button
                  key={color.value}
                  className={`color-option ${currentColor === color.value ? 'selected' : ''}`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => handleColorSelect(color.value)}
                  title={color.name}
                  aria-label={`Selecionar cor ${color.name}`}
                >
                  {currentColor === color.value && (
                    <Check 
                      size={16} 
                      color={color.value === '#FFFFFF' ? '#000000' : '#FFFFFF'} 
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="color-picker-custom">
              <label htmlFor="custom-color" className="custom-color-label">
                Cor personalizada:
              </label>
              <div className="custom-color-input-wrapper">
                <input
                  id="custom-color"
                  type="color"
                  value={currentColor}
                  onChange={(e) => handleColorSelect(e.target.value)}
                  className="custom-color-input"
                />
                <span className="custom-color-value">{currentColor}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ColorPicker;