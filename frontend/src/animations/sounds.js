/**
 * Sound Effects Manager
 * Handles all sound playback with proper error handling
 */

class SoundManager {
  constructor() {
    this.sounds = {
      click: '/sounds/click.mp3',
      success: '/sounds/success.mp3',
      error: '/sounds/error.mp3',
      typing: '/sounds/typing.mp3'
    };
    
    this.audioCache = {};
  }
  
  /**
   * Check if sound is enabled
   * @returns {boolean}
   */
  isSoundEnabled() {
    return document.body.getAttribute('data-sound') === 'on';
  }
  
  /**
   * Preload a sound
   * @param {string} soundName - Name of the sound
   */
  preload(soundName) {
    if (!this.sounds[soundName]) {
      console.warn(`Sound "${soundName}" not found`);
      return;
    }
    
    if (!this.audioCache[soundName]) {
      this.audioCache[soundName] = new Audio(this.sounds[soundName]);
      this.audioCache[soundName].preload = 'auto';
    }
  }
  
  /**
   * Play a sound effect
   * @param {string} soundName - Name of the sound to play
   * @param {Object} options - Playback options (volume, loop, etc.)
   */
  play(soundName, options = {}) {
    if (!this.isSoundEnabled()) {
      return;
    }
    
    if (!this.sounds[soundName]) {
      console.warn(`Sound "${soundName}" not found`);
      return;
    }
    
    try {
      // Get or create audio element
      let audio = this.audioCache[soundName];
      if (!audio) {
        audio = new Audio(this.sounds[soundName]);
        this.audioCache[soundName] = audio;
      }
      
      // Reset audio to start
      audio.currentTime = 0;
      
      // Apply options
      if (options.volume !== undefined) {
        audio.volume = Math.max(0, Math.min(1, options.volume));
      } else {
        audio.volume = 0.5; // Default volume
      }
      
      if (options.loop !== undefined) {
        audio.loop = options.loop;
      }
      
      // Play with error handling
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log('Audio playback prevented:', error.message);
          // User interaction required - audio will play on next user action
        });
      }
    } catch (error) {
      console.log('Audio error:', error.message);
    }
  }
  
  /**
   * Stop a sound
   * @param {string} soundName - Name of the sound to stop
   */
  stop(soundName) {
    const audio = this.audioCache[soundName];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }
  
  /**
   * Stop all sounds
   */
  stopAll() {
    Object.values(this.audioCache).forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
  }
  
  /**
   * Preload all sounds
   */
  preloadAll() {
    Object.keys(this.sounds).forEach(soundName => {
      this.preload(soundName);
    });
  }
  
  /**
   * Add a custom sound
   * @param {string} name - Sound name
   * @param {string} path - Path to sound file
   */
  addSound(name, path) {
    this.sounds[name] = path;
  }
}

// Create singleton instance
const soundManager = new SoundManager();

// Preload sounds on module load
soundManager.preloadAll();

// Export singleton and individual functions
export default soundManager;

export const playSound = (name, options) => soundManager.play(name, options);
export const stopSound = (name) => soundManager.stop(name);
export const stopAllSounds = () => soundManager.stopAll();
export const isSoundEnabled = () => soundManager.isSoundEnabled();
export const addSound = (name, path) => soundManager.addSound(name, path);
