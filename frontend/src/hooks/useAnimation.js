/**
 * useAnimation Hook
 * React hook for using animation utilities in components
 */

import { useEffect, useCallback } from 'react';
import { 
  createRotatingText,
  createTypingEffect,
  fadeIn,
  slideIn,
  launchConfetti,
  launchSideConfetti,
  launchConfettiBurst,
  searchSuccessConfetti,
  confettiRain,
  playSound,
  stopSound,
  stopAllSounds,
  isSoundEnabled,
  addButtonHoverAnimation,
  initButtonAnimations,
  initScrollReveal
} from '../animations';

export function useAnimation() {
  /**
   * Play a sound effect
   */
  const play = useCallback((soundName, options) => {
    playSound(soundName, options);
  }, []);

  /**
   * Stop a sound
   */
  const stop = useCallback((soundName) => {
    stopSound(soundName);
  }, []);

  /**
   * Check if sounds are enabled
   */
  const soundsEnabled = useCallback(() => {
    return isSoundEnabled();
  }, []);

  /**
   * Launch confetti
   */
  const celebrate = useCallback((type = 'default', options = {}) => {
    switch (type) {
      case 'side':
        launchSideConfetti();
        break;
      case 'burst':
        launchConfettiBurst();
        break;
      case 'success':
        searchSuccessConfetti();
        break;
      case 'rain':
        return confettiRain(options.duration || 3000);
      default:
        launchConfetti(options);
    }
  }, []);

  /**
   * Initialize scroll reveal on mount
   */
  const useScrollReveal = useCallback((selector, options) => {
    useEffect(() => {
      const cleanup = initScrollReveal(selector, options);
      return cleanup;
    }, [selector, options]);
  }, []);

  /**
   * Initialize button animations on mount
   */
  const useButtonAnimations = useCallback(() => {
    useEffect(() => {
      const cleanup = initButtonAnimations();
      return cleanup;
    }, []);
  }, []);

  /**
   * Create rotating text effect
   */
  const useRotatingText = useCallback((items, interval, callback) => {
    useEffect(() => {
      const cleanup = createRotatingText(items, interval, callback);
      return cleanup;
    }, [items, interval, callback]);
  }, []);

  /**
   * Create typing effect
   */
  const useTypingEffect = useCallback((text, speed, callback) => {
    useEffect(() => {
      const cleanup = createTypingEffect(text, speed, callback);
      return cleanup;
    }, [text, speed, callback]);
  }, []);

  return {
    // Sound effects
    playSound: play,
    stopSound: stop,
    stopAllSounds,
    soundsEnabled,
    
    // Confetti
    celebrate,
    launchConfetti,
    launchSideConfetti,
    launchConfettiBurst,
    
    // Typography
    createRotatingText,
    createTypingEffect,
    useRotatingText,
    useTypingEffect,
    
    // Element animations
    fadeIn,
    slideIn,
    addButtonHoverAnimation,
    
    // Auto-init hooks
    useScrollReveal,
    useButtonAnimations
  };
}
