import { useState, useEffect } from 'react';
import QuietSpace from './components/QuietSpace';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check for saved preference or default to light mode
    const savedTheme = localStorage.getItem('quiet-place-theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('quiet-place-theme', newMode ? 'dark' : 'light');
  };

  if (!mounted) {
    return <div className="loading-screen"></div>;
  }

  return (
    <QuietSpace isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
  );
}

export default App;