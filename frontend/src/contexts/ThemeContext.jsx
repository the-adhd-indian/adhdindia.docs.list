import { createContext, useContext, useState, useEffect } from 'react';
import soundManager from '../animations/sounds';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [font, setFont] = useState('standard');
  const [sound, setSound] = useState('off');

  // Load saved preferences on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedFont = localStorage.getItem('font') || 'standard';
    const savedSound = localStorage.getItem('sound') || 'off';

    setTheme(savedTheme);
    setFont(savedFont);
    setSound(savedSound);

    // Apply to body
    document.body.setAttribute('data-theme', savedTheme);
    document.body.setAttribute('data-font', savedFont);
    document.body.setAttribute('data-sound', savedSound);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const toggleFont = () => {
    const newFont = font === 'standard' ? 'dyslexic' : 'standard';
    setFont(newFont);
    document.body.setAttribute('data-font', newFont);
    localStorage.setItem('font', newFont);
  };

  const toggleSound = () => {
    const newSound = sound === 'off' ? 'on' : 'off';
    setSound(newSound);
    document.body.setAttribute('data-sound', newSound);
    localStorage.setItem('sound', newSound);
  };

  const playSound = (soundName, options = {}) => {
    soundManager.play(soundName, options);
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      font,
      sound,
      toggleTheme,
      toggleFont,
      toggleSound,
      playSound
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
