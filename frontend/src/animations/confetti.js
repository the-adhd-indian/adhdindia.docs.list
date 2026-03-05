/**
 * Confetti Animations
 * Handles celebration effects using tsparticles-confetti
 */

/**
 * Launch confetti from the bottom of the screen
 * @param {Object} options - Confetti options
 */
export function launchConfetti(options = {}) {
  // Check if confetti library is loaded
  if (typeof confetti === 'undefined') {
    console.warn('Confetti library not loaded');
    return;
  }
  
  const defaults = {
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#5e35b1', '#ff7a33', '#22c55e', '#3b82f6']
  };
  
  confetti({
    ...defaults,
    ...options
  });
}

/**
 * Launch confetti from both sides
 */
export function launchSideConfetti() {
  if (typeof confetti === 'undefined') {
    console.warn('Confetti library not loaded');
    return;
  }
  
  const defaults = {
    particleCount: 50,
    angle: 60,
    spread: 55,
    origin: { x: 0 },
    colors: ['#5e35b1', '#ff7a33', '#22c55e', '#3b82f6']
  };
  
  // Left side
  confetti({
    ...defaults,
    angle: 60,
    origin: { x: 0 }
  });
  
  // Right side
  confetti({
    ...defaults,
    angle: 120,
    origin: { x: 1 }
  });
}

/**
 * Launch confetti burst (explosion effect)
 */
export function launchConfettiBurst() {
  if (typeof confetti === 'undefined') {
    console.warn('Confetti library not loaded');
    return;
  }
  
  confetti({
    particleCount: 150,
    spread: 180,
    origin: { y: 0.5 },
    colors: ['#5e35b1', '#ff7a33', '#22c55e', '#3b82f6', '#f59e0b']
  });
}

/**
 * Launch confetti on search success
 */
export function searchSuccessConfetti() {
  launchConfetti({
    particleCount: 50,
    spread: 60,
    origin: { y: 0.7 }
  });
}

/**
 * Continuous confetti rain (use sparingly!)
 * @param {number} duration - Duration in ms
 * @returns {Function} Cleanup function to stop confetti
 */
export function confettiRain(duration = 3000) {
  if (typeof confetti === 'undefined') {
    console.warn('Confetti library not loaded');
    return () => {};
  }
  
  const end = Date.now() + duration;
  
  const frame = () => {
    confetti({
      particleCount: 2,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#5e35b1', '#ff7a33', '#22c55e']
    });
    
    confetti({
      particleCount: 2,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#5e35b1', '#ff7a33', '#22c55e']
    });
    
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  
  frame();
  
  // Return cleanup function
  return () => {
    // Confetti automatically stops after duration
  };
}
