import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const themes = [
  { id: 'midnight', name: 'Midnight Classic', desc: 'YouTube Classic Polished Dark' },
  { id: 'cyberpunk', name: 'Cyberpunk Neon', desc: 'Glowing magenta and cyan aesthetics' },
  { id: 'nebula', name: 'Nebula Dream', desc: 'Deep violet gradient glassmorphism' },
  { id: 'sakura', name: 'Minimal Sakura', desc: 'Calming soft pink and warm cream' },
  { id: 'retro', name: 'Retro Terminal', desc: 'CRT phosphor green cyber nostalgia' }
];

export const fonts = [
  { id: 'default', name: 'Theme Choice', desc: 'Uses the default font for the selected theme' },
  { id: 'modern', name: 'Modern Sans (Inter)', desc: 'Clean, professional sans-serif typography' },
  { id: 'futuristic', name: 'Futuristic (Orbitron)', desc: 'High-tech sci-fi geometric font' },
  { id: 'serif', name: 'Elegant Serif (Lora)', desc: 'Beautiful, artistic editorial serif' },
  { id: 'retro', name: 'Retro Mono (Fira Code)', desc: 'Developer monospace typewriter font' }
];

export const speeds = [
  { id: 'default', name: 'Normal (0.4s)', value: 'default' },
  { id: 'subtle', name: 'Dreamy (0.6s)', value: 'subtle' },
  { id: 'dynamic', name: 'Snappy (0.2s)', value: 'dynamic' },
  { id: 'static', name: 'None (0s)', value: 'static' }
];

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('yt-clone-theme') || 'midnight';
  });
  
  const [font, setFont] = useState(() => {
    return localStorage.getItem('yt-clone-font') || 'default';
  });
  
  const [speed, setSpeed] = useState(() => {
    return localStorage.getItem('yt-clone-speed') || 'default';
  });

  useEffect(() => {
    // Apply changes to document root
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-font', font);
    root.setAttribute('data-speed', speed);
    
    // Save to local storage
    localStorage.setItem('yt-clone-theme', theme);
    localStorage.setItem('yt-clone-font', font);
    localStorage.setItem('yt-clone-speed', speed);
  }, [theme, font, speed]);

  return (
    <ThemeContext.Provider value={{
      theme,
      setTheme,
      font,
      setFont,
      speed,
      setSpeed,
      themes,
      fonts,
      speeds
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
