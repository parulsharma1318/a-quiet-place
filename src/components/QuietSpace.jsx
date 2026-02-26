import { useState, useEffect } from 'react';
import { images } from '../data/images';
import { useDailyMessage } from '../hooks/useDailyMessage';

const QuietSpace = ({ isDarkMode, toggleTheme }) => {
  const dailyMessage = useDailyMessage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageTransitioning, setIsImageTransitioning] = useState(false);
  const [showContent, setShowContent] = useState(false);

  // Slow image rotation - every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsImageTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
        setIsImageTransitioning(false);
      }, 2000); // Wait for fade out
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Fade in content on mount
  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const currentImage = images[currentImageIndex];

  return (
    <div className={`quiet-space ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Background Image Layer */}
      <div 
        className={`image-layer ${isImageTransitioning ? 'fading' : ''}`}
        style={{ backgroundImage: `url(${currentImage.url})` }}
      >
        <div className="image-overlay"></div>
      </div>

      {/* Theme Toggle - Subtle */}
      <button 
        className="theme-toggle" 
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {isDarkMode ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        )}
      </button>

      {/* Main Content */}
      <main className={`content ${showContent ? 'visible' : ''}`}>
        <div className="card">
          <p className="message">{dailyMessage}</p>
          <span className="date">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long',
              month: 'long', 
              day: 'numeric'
            })}
          </span>
        </div>
      </main>

      {/* Footer */}
      <footer className={`footer ${showContent ? 'visible' : ''}`}>
        <span className="footer-text">This space exists, whether you visit or not.</span>
      </footer>
    </div>
  );
};

export default QuietSpace;