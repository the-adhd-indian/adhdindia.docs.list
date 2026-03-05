/**
 * Animation System Entry Point
 * Exports all animation utilities
 */

// Typography animations
export {
  createRotatingText,
  createTypingEffect,
  fadeIn,
  slideIn
} from './typography';

// Confetti effects
export {
  launchConfetti,
  launchSideConfetti,
  launchConfettiBurst,
  searchSuccessConfetti,
  confettiRain
} from './confetti';

// Sound effects
export {
  default as soundManager,
  playSound,
  stopSound,
  stopAllSounds,
  isSoundEnabled,
  addSound
} from './sounds';

/**
 * Button hover animations
 * @param {HTMLElement} button - Button element to animate
 */
export function addButtonHoverAnimation(button) {
  if (!button) return;
  
  const handleMouseEnter = () => {
    button.classList.add('bounce');
  };
  
  const handleMouseLeave = () => {
    button.classList.remove('bounce');
  };
  
  button.addEventListener('mouseenter', handleMouseEnter);
  button.addEventListener('mouseleave', handleMouseLeave);
  
  // Return cleanup function
  return () => {
    button.removeEventListener('mouseenter', handleMouseEnter);
    button.removeEventListener('mouseleave', handleMouseLeave);
  };
}

/**
 * Apply button animations to all buttons with specific classes
 */
export function initButtonAnimations() {
  const buttons = document.querySelectorAll('.action-btn, .pill-btn, .icon-btn, .card-btn');
  const cleanupFunctions = [];
  
  buttons.forEach(button => {
    const cleanup = addButtonHoverAnimation(button);
    if (cleanup) cleanupFunctions.push(cleanup);
  });
  
  return () => {
    cleanupFunctions.forEach(cleanup => cleanup());
  };
}

/**
 * Scroll reveal animation
 * @param {string} selector - CSS selector for elements to animate
 * @param {Object} options - Intersection observer options
 */
export function initScrollReveal(selector = '.reveal', options = {}) {
  const defaultOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    ...options
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, defaultOptions);
  
  const elements = document.querySelectorAll(selector);
  elements.forEach(el => observer.observe(el));
  
  return () => observer.disconnect();
}
