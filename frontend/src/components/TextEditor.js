import React, { useState, useEffect } from 'react';
import { Type, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Palette, Plus, Minus } from 'lucide-react';
import './TextEditor.css';

const TextEditor = ({ initialText, onTextChange, textColor, onColorChange }) => {
  const [text, setText] = useState(initialText || '');
  const [fontSize, setFontSize] = useState(14); // Tamanho padrão 14px
  const [fontFamily, setFontFamily] = useState('Arial');
  const [isBold, setIsBold] = useState(true); // Negrito padrão
  const [isItalic, setIsItalic] = useState(true); // Itálico padrão
  const [isUnderline, setIsUnderline] = useState(false);
  const [textAlign, setTextAlign] = useState('center');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [customName, setCustomName] = useState('');

  const fontOptions = [
    'Arial',
    'Georgia',
    'Times New Roman',
    'Helvetica',
    'Verdana',
    'Comic Sans MS',
    'Impact',
    'Trebuchet MS',
    'Courier New',
    'Palatino'
  ];

  const colorOptions = [
    '#FFFFFF', '#000000', '#FF6B6B', '#4ECDC4', 
    '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA',
    '#FFD93D', '#FF6B9D', '#C44569', '#F8B500'
  ];

  useEffect(() => {
    const formattedText = formatText();
    onTextChange({
      text: formattedText,
      fontSize,
      fontFamily,
      isBold,
      isItalic,
      isUnderline,
      textAlign,
      color: textColor
    });
  }, [text, fontSize, fontFamily, isBold, isItalic, isUnderline, textAlign, textColor, customName]);

  const formatText = () => {
    let formattedText = text;
    
    // Substituir placeholder do nome se existir
    if (customName.trim()) {
      formattedText = formattedText.replace(/\[NOME\]/g, customName.trim());
    }
    
    return formattedText;
  };

  const insertNamePlaceholder = () => {
    const newText = text + (text ? ' ' : '') + '[NOME]';
    setText(newText);
  };

  const increaseFontSize = () => {
    if (fontSize < 48) {
      setFontSize(fontSize + 2);
    }
  };

  const decreaseFontSize = () => {
    if (fontSize > 12) {
      setFontSize(fontSize - 2);
    }
  };

  return (
    <div className="text-editor">
      <div className="editor-header">
        <h3>✏️ Editor de Texto</h3>
      </div>

      {/* Área de texto */}
      <div className="text-input-section">
        <label>Texto do Cartão:</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite o texto do seu cartão aqui..."
          className="text-input"
          rows={4}
        />
        
        <div className="name-section">
          <label>Nome Personalizado:</label>
          <div className="name-input-group">
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Digite um nome (opcional)"
              className="name-input"
            />
            <button 
              onClick={insertNamePlaceholder}
              className="insert-name-btn"
              title="Inserir placeholder [NOME] no texto"
            >
              Inserir [NOME]
            </button>
          </div>
          <small>Dica: Use [NOME] no texto para inserir o nome personalizado</small>
        </div>
      </div>

      {/* Controles de formatação */}
      <div className="formatting-controls">
        
        {/* Fonte */}
        <div className="control-group">
          <label>Fonte:</label>
          <select 
            value={fontFamily} 
            onChange={(e) => setFontFamily(e.target.value)}
            className="font-select"
          >
            {fontOptions.map(font => (
              <option key={font} value={font}>{font}</option>
            ))}
          </select>
        </div>

        {/* Tamanho da fonte */}
        <div className="control-group">
          <label>Tamanho:</label>
          <div className="size-controls">
            <button onClick={decreaseFontSize} className="size-btn">
              <Minus size={16} />
            </button>
            <span className="size-display">{fontSize}px</span>
            <button onClick={increaseFontSize} className="size-btn">
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Estilos de texto */}
        <div className="control-group">
          <label>Estilo:</label>
          <div className="style-buttons">
            <button 
              onClick={() => setIsBold(!isBold)}
              className={`style-btn ${isBold ? 'active' : ''}`}
              title="Negrito"
            >
              <Bold size={16} />
            </button>
            <button 
              onClick={() => setIsItalic(!isItalic)}
              className={`style-btn ${isItalic ? 'active' : ''}`}
              title="Itálico"
            >
              <Italic size={16} />
            </button>
            <button 
              onClick={() => setIsUnderline(!isUnderline)}
              className={`style-btn ${isUnderline ? 'active' : ''}`}
              title="Sublinhado"
            >
              <Underline size={16} />
            </button>
          </div>
        </div>

        {/* Alinhamento */}
        <div className="control-group">
          <label>Alinhamento:</label>
          <div className="align-buttons">
            <button 
              onClick={() => setTextAlign('left')}
              className={`align-btn ${textAlign === 'left' ? 'active' : ''}`}
              title="Alinhar à esquerda"
            >
              <AlignLeft size={16} />
            </button>
            <button 
              onClick={() => setTextAlign('center')}
              className={`align-btn ${textAlign === 'center' ? 'active' : ''}`}
              title="Centralizar"
            >
              <AlignCenter size={16} />
            </button>
            <button 
              onClick={() => setTextAlign('right')}
              className={`align-btn ${textAlign === 'right' ? 'active' : ''}`}
              title="Alinhar à direita"
            >
              <AlignRight size={16} />
            </button>
          </div>
        </div>

        {/* Cor do texto */}
        <div className="control-group">
          <label>Cor:</label>
          <div className="color-section">
            <button 
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="color-picker-btn"
              style={{ backgroundColor: textColor }}
              title="Escolher cor"
            >
              <Palette size={16} />
            </button>
            
            {showColorPicker && (
              <div className="color-picker-dropdown">
                <div className="color-grid">
                  {colorOptions.map(color => (
                    <button
                      key={color}
                      onClick={() => {
                        onColorChange(color);
                        setShowColorPicker(false);
                      }}
                      className={`color-option ${textColor === color ? 'selected' : ''}`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preview do texto formatado */}
      <div className="text-preview">
        <label>Preview:</label>
        <div 
          className="preview-text"
          style={{
            fontSize: `${fontSize}px`,
            fontFamily: fontFamily,
            fontWeight: isBold ? 'bold' : 'normal',
            fontStyle: isItalic ? 'italic' : 'normal',
            textDecoration: isUnderline ? 'underline' : 'none',
            textAlign: textAlign,
            color: textColor,
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}
        >
          {formatText() || 'Digite um texto para ver o preview...'}
        </div>
      </div>
    </div>
  );
};

export default TextEditor;