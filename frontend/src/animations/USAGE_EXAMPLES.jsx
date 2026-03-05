/**
 * ANIMATION SYSTEM DOCUMENTATION
 * ================================
 * 
 * This file demonstrates how to use all the animation modules in your React components.
 * The animation system is modular and located in: src/animations/
 * 
 * FOLDER STRUCTURE:
 * -----------------
 * src/animations/
 *   ├── index.js         - Main entry point, exports all animations
 *   ├── typography.js    - Text animations (rotating text, typing effects)
 *   ├── confetti.js      - Celebration effects
 *   └── sounds.js        - Sound effect manager
 * 
 * USAGE EXAMPLES:
 * ===============
 */

import React, { useState, useEffect } from 'react';
import { 
  // Typography animations
  createRotatingText,
  createTypingEffect,
  fadeIn,
  slideIn,
  
  // Confetti effects
  launchConfetti,
  launchSideConfetti,
  launchConfettiBurst,
  searchSuccessConfetti,
  confettiRain,
  
  // Sound effects
  playSound,
  stopSound,
  isSoundEnabled,
  
  // Utility functions
  addButtonHoverAnimation,
  initScrollReveal
} from '../animations';

/**
 * EXAMPLE 1: Typography - Rotating Text
 * --------------------------------------
 * Use this for dynamic headers that cycle through different words
 */
export function RotatingTextExample() {
  const [text, setText] = useState('Therapists');
  
  useEffect(() => {
    const items = ['Therapists', 'Psychiatrists', 'Psychologists', 'Counselors'];
    const cleanup = createRotatingText(items, 3000, setText);
    
    return cleanup; // Cleanup function to stop the rotation
  }, []);
  
  return <h1>Find ADHD-friendly {text}</h1>;
}

/**
 * EXAMPLE 2: Typography - Typing Effect
 * --------------------------------------
 * Creates a character-by-character typing animation
 */
export function TypingEffectExample() {
  const [text, setText] = useState('');
  
  useEffect(() => {
    const cleanup = createTypingEffect(
      'Welcome to ADHD Friendly Psychs!',
      100, // Speed in ms per character
      setText
    );
    
    return cleanup;
  }, []);
  
  return <p>{text}</p>;
}

/**
 * EXAMPLE 3: Confetti - Button Click Celebrations
 * ------------------------------------------------
 * Add confetti to important actions like form submissions
 */
export function ConfettiButtonExample() {
  const handleClick = () => {
    // Play click sound
    playSound('click');
    
    // Launch confetti
    launchConfetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };
  
  const handleBigCelebration = () => {
    playSound('success');
    launchConfettiBurst(); // Explosion effect!
  };
  
  const handleSearchSuccess = () => {
    playSound('success');
    searchSuccessConfetti(); // Optimized for search results
  };
  
  return (
    <div>
      <button onClick={handleClick}>Click Me!</button>
      <button onClick={handleBigCelebration}>Big Celebration!</button>
      <button onClick={handleSearchSuccess}>Search Success!</button>
    </div>
  );
}

/**
 * EXAMPLE 4: Sound Effects
 * -------------------------
 * Play sounds on various interactions
 */
export function SoundExamples() {
  const handleButtonClick = () => {
    playSound('click', { volume: 0.5 });
  };
  
  const handleSuccess = () => {
    playSound('success', { volume: 0.7 });
  };
  
  const handleError = () => {
    playSound('error', { volume: 0.6 });
  };
  
  const handleTyping = () => {
    playSound('typing', { volume: 0.3, loop: true });
  };
  
  return (
    <div>
      <p>Sound enabled: {isSoundEnabled() ? 'Yes' : 'No'}</p>
      <button onClick={handleButtonClick}>Click Sound</button>
      <button onClick={handleSuccess}>Success Sound</button>
      <button onClick={handleError}>Error Sound</button>
      <button onClick={handleTyping}>Typing Sound (Loop)</button>
    </div>
  );
}

/**
 * EXAMPLE 5: Element Animations
 * ------------------------------
 * Fade in and slide in effects for elements
 */
export function ElementAnimationExample() {
  useEffect(() => {
    const element = document.querySelector('.animate-me');
    
    // Fade in
    fadeIn(element, 500);
    
    // Or slide in from a direction
    // slideIn(element, 'up', 500);
    // slideIn(element, 'down', 500);
    // slideIn(element, 'left', 500);
    // slideIn(element, 'right', 500);
  }, []);
  
  return <div className="animate-me">I will fade in!</div>;
}

/**
 * EXAMPLE 6: Scroll Reveal
 * --------------------------
 * Elements fade in as they scroll into view
 */
export function ScrollRevealExample() {
  useEffect(() => {
    // Initialize scroll reveal for all elements with .reveal class
    const cleanup = initScrollReveal('.reveal', {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    return cleanup;
  }, []);
  
  return (
    <div>
      <div className="reveal">This will fade in when scrolled into view</div>
      <div className="reveal">This too!</div>
      <div className="reveal">And this!</div>
    </div>
  );
}

/**
 * EXAMPLE 7: Button Hover Animations
 * -----------------------------------
 * Add bounce effect to buttons on hover
 */
export function ButtonHoverExample() {
  useEffect(() => {
    const button = document.querySelector('.special-button');
    const cleanup = addButtonHoverAnimation(button);
    
    return cleanup;
  }, []);
  
  return <button className="special-button">Hover me!</button>;
}

/**
 * EXAMPLE 8: Combined Animation Flow
 * -----------------------------------
 * Example of a complete interaction with multiple animations
 */
export function CompleteExample() {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Play sound
    playSound('success', { volume: 0.6 });
    
    // Launch confetti from both sides
    launchSideConfetti();
    
    // Show success message with fade in
    const message = document.querySelector('.success-message');
    fadeIn(message, 300);
  };
  
  return (
    <form onSubmit={handleFormSubmit}>
      <input type="text" placeholder="Your name" />
      <button type="submit">Submit</button>
      <div className="success-message" style={{ display: 'none' }}>
        Success! 🎉
      </div>
    </form>
  );
}

/**
 * BEST PRACTICES:
 * ===============
 * 
 * 1. **Sound Effects**
 *    - Always check if sound is enabled before playing
 *    - Use appropriate volume levels (0.3-0.7 recommended)
 *    - Don't overuse - only on important interactions
 * 
 * 2. **Confetti**
 *    - Use sparingly for major achievements
 *    - Consider performance on slower devices
 *    - Great for: form submissions, search success, milestones
 * 
 * 3. **Typography Effects**
 *    - Don't animate too fast (min 2-3 seconds between rotations)
 *    - Ensure text is readable during animation
 *    - Consider accessibility - provide skip option if needed
 * 
 * 4. **Cleanup**
 *    - Always return cleanup functions from useEffect
 *    - Stop animations when component unmounts
 *    - Prevent memory leaks with proper cleanup
 * 
 * 5. **Accessibility**
 *    - Respect prefers-reduced-motion
 *    - Provide alternatives for screen readers
 *    - Ensure animations don't interfere with usability
 */

/**
 * MOBILE RESPONSIVENESS:
 * ======================
 * 
 * All animations are mobile-friendly and respect device capabilities.
 * The sound manager automatically handles audio playback restrictions
 * on mobile devices.
 * 
 * Confetti is optimized for performance and will work smoothly on
 * most modern mobile devices.
 */
