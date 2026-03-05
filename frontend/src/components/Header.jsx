import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { logHeaderLayout } from '../utils/debug';

export function Header() {
  const { theme, font, sound, toggleTheme, toggleFont, toggleSound, playSound } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [navSpacing, setNavSpacing] = useState('normal'); // 'normal' | 'compact' | 'tight'
  const location = useLocation();
  
  // Refs for all layout elements
  const headerRef = useRef(null);
  const logoRef = useRef(null);
  const navRef = useRef(null);
  const controlsRef = useRef(null);
  const loginBtnRef = useRef(null);

  // Debug logging with smart spacing adjustment
  useEffect(() => {
    const analyzeLayout = () => {
      const analysis = logHeaderLayout({
        headerRef,
        logoRef,
        navRef,
        controlsRef,
        loginBtnRef
      });
      
      if (analysis && window.innerWidth > 768) {
        // Adjust spacing based on utilization
        if (analysis.isOverflowing || analysis.utilizationPercent > 95) {
          setNavSpacing('tight');
        } else if (analysis.utilizationPercent > 85) {
          setNavSpacing('compact');
        } else {
          setNavSpacing('normal');
        }
      }
    };

    // Run immediately and on resize
    const timeoutId = setTimeout(analyzeLayout, 100); // Small delay for layout to settle
    window.addEventListener('resize', analyzeLayout);
    
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', analyzeLayout);
    };
  }, [location.pathname]); // Re-analyze on route change

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    playSound('click');
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky-header" ref={headerRef}>
      <div className="container">
        <Link 
          ref={logoRef}
          to="/" 
          className="logo" 
          aria-label="The ADHD Indian Home" 
          onClick={() => playSound('click')}
        >
          <div className="spinner-container">
            <img src="/logo/adhd-logo.gif" alt="" className="spinner-logo" aria-hidden="true" />
          </div>
        </Link>
        {/* site name intentionally removed from logo (image-only) */}
        
        <nav 
          ref={navRef} 
          className={`main-nav nav-spacing-${navSpacing} ${isMobileMenuOpen ? 'mobile-nav-open' : ''}`}
        >
          <Link 
            to="/find-expert" 
            className={`nav-link ${isActive('/find-expert') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <i className='bx bx-search'></i>
            <span>ADHD Friendly Psychs</span>
          </Link>
          <Link 
            to="/add-psych" 
            className={`nav-link ${isActive('/add-psych') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <i className='bx bx-plus-medical'></i>
            <span>Add your Psych</span>
          </Link>
          <Link 
            to="/blog" 
            className={`nav-link ${isActive('/blog') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <i className='bx bx-book-open'></i>
            <span>ADHD Blog</span>
          </Link>
          <Link 
            to="/adhd-fun" 
            className={`nav-link ${isActive('/adhd-fun') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <i className='bx bx-grid-alt'></i>
            <span>ADHD Fun</span>
          </Link>
          <Link 
            to="/whats-new" 
            className={`nav-link ${isActive('/whats-new') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <i className='bx bx-gift'></i>
            <span>What's New</span>
          </Link>
          <Link 
            to="/community" 
            className={`nav-link ${isActive('/community') ? 'active' : ''}`}
            onClick={closeMobileMenu}
          >
            <i className='bx bx-group'></i>
            <span>Community</span>
          </Link>
        </nav>
        
        <div ref={controlsRef} className="controls">
          <button 
            className="icon-btn desktop-only" 
            id="theme-toggle" 
            aria-label="Toggle dark mode"
            onClick={() => { toggleTheme(); playSound('click'); }}
          >
            <i className={`bx ${theme === 'light' ? 'bx-moon' : 'bx-sun'}`}></i>
          </button>
          <button 
            className="icon-btn desktop-only" 
            id="sound-toggle" 
            aria-label="Toggle sound effects"
            onClick={() => { toggleSound(); playSound('click'); }}
          >
            <i className={`bx ${sound === 'off' ? 'bx-volume-mute' : 'bx-volume-full'}`}></i>
          </button>
          <button 
            className="icon-btn desktop-only" 
            id="font-toggle" 
            aria-label="Toggle dyslexic font"
            onClick={() => { toggleFont(); playSound('click'); }}
          >
            <i className='bx bx-font'></i>
          </button>
          <button 
            ref={loginBtnRef}
            id="login-btn" 
            className="pill-btn desktop-only" 
            onClick={() => playSound('click')}
          >
            Login
          </button>
        </div>
        
        {/* Mobile controls row */}
        <div className="mobile-controls">
          <button 
            className="icon-btn mobile-only" 
            aria-label="Toggle dark mode"
            onClick={() => { toggleTheme(); playSound('click'); }}
          >
            <i className={`bx ${theme === 'light' ? 'bx-moon' : 'bx-sun'}`}></i>
          </button>
          <button 
            className="icon-btn mobile-only" 
            aria-label="Toggle sound effects"
            onClick={() => { toggleSound(); playSound('click'); }}
          >
            <i className={`bx ${sound === 'off' ? 'bx-volume-mute' : 'bx-volume-full'}`}></i>
          </button>
          <button 
            className="icon-btn mobile-only" 
            aria-label="Toggle dyslexic font"
            onClick={() => { toggleFont(); playSound('click'); }}
          >
            <i className='bx bx-font'></i>
          </button>
          <div className="mobile-right">
            <button 
              id="mobile-login-btn" 
              className="pill-btn mobile-only" 
              onClick={() => playSound('click')}
            >
              Login
            </button>
            <button 
              className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
              id="mobile-menu-btn" 
              aria-label="Toggle mobile menu"
              onClick={handleMobileMenuToggle}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
