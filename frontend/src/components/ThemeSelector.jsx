import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { X, Sparkles, Type, Zap, Check, RotateCcw } from 'lucide-react';

const ThemeSelector = ({ isOpen, onClose }) => {
  const { 
    theme, setTheme, 
    font, setFont, 
    speed, setSpeed, 
    themes, fonts, speeds 
  } = useTheme();

  if (!isOpen) return null;

  const handleReset = () => {
    setTheme('midnight');
    setFont('default');
    setSpeed('default');
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div className="theme-drawer-backdrop" onClick={onClose}></div>
      
      {/* Theme Customizer Drawer */}
      <div className="theme-drawer-panel fade-in-right">
        <div className="theme-drawer-header">
          <div className="theme-drawer-title">
            <Sparkles className="icon-pulse" size={20} />
            <h2>Aura Customizer</h2>
          </div>
          <button className="theme-drawer-close" onClick={onClose} aria-label="Close customizer">
            <X size={20} />
          </button>
        </div>

        <div className="theme-drawer-body">
          {/* Section 1: Themes (Aura) */}
          <div className="customizer-section">
            <h3>
              <Sparkles size={16} /> Select Theme Aura
            </h3>
            <p className="section-subtitle">Transforms the base color palette, glows, and ambient backdrop lighting</p>
            <div className="customizer-grid">
              {themes.map((t) => (
                <button
                  key={t.id}
                  className={`customizer-card theme-btn-${t.id} ${theme === t.id ? 'active' : ''}`}
                  onClick={() => setTheme(t.id)}
                >
                  <div className="card-indicator">
                    {theme === t.id && <Check size={12} />}
                  </div>
                  <span className="card-name">{t.name}</span>
                  <span className="card-desc">{t.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Fonts (Typography) */}
          <div className="customizer-section">
            <h3>
              <Type size={16} /> Typography Style
            </h3>
            <p className="section-subtitle">Overrides the heading and reading fonts for the ultimate look</p>
            <div className="customizer-list">
              {fonts.map((f) => (
                <button
                  key={f.id}
                  className={`customizer-list-item font-preview-${f.id} ${font === f.id ? 'active' : ''}`}
                  onClick={() => setFont(f.id)}
                >
                  <div className="item-left">
                    <span className="font-indicator">
                      {font === f.id ? <Check size={12} /> : null}
                    </span>
                    <div className="item-text">
                      <span className="item-name">{f.name}</span>
                      <span className="item-desc">{f.desc}</span>
                    </div>
                  </div>
                  <span className="font-preview-snippet">Aa</span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Speed (Animations) */}
          <div className="customizer-section">
            <h3>
              <Zap size={16} /> Animation Dynamics
            </h3>
            <p className="section-subtitle">Adjusts the duration and feel of visual transitions and hover scaling</p>
            <div className="customizer-row">
              {speeds.map((s) => (
                <button
                  key={s.id}
                  className={`customizer-pill ${speed === s.id ? 'active' : ''}`}
                  onClick={() => setSpeed(s.id)}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="theme-drawer-footer">
          <button className="reset-customizer-btn" onClick={handleReset}>
            <RotateCcw size={16} />
            Reset to Default
          </button>
        </div>
      </div>
    </>
  );
};

export default ThemeSelector;
