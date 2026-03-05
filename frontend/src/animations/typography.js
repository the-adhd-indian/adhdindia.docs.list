/**
 * Typography Animations
 * Handles text effects like typing animation, rotating text, etc.
 */

/**
 * Creates a typing effect that cycles through different professions
 * @param {Array<string>} items - Array of text items to cycle through
 * @param {number} interval - Time in ms between text changes
 * @param {Function} callback - Callback function to update text
 * @returns {Function} Cleanup function to clear interval
 */
export function createRotatingText(items, interval = 4500, callback) {
  let index = 0;
  
  const intervalId = setInterval(() => {
    index = (index + 1) % items.length;
    callback(items[index]);
  }, interval);
  
  return () => clearInterval(intervalId);
}

/**
 * Creates a character-by-character typing effect
 * @param {string} text - Text to type out
 * @param {number} speed - Typing speed in ms per character
 * @param {Function} callback - Callback function to update text
 * @returns {Function} Cleanup function to clear timeout
 */
export function createTypingEffect(text, speed = 220, callback) {
  let currentIndex = 0;
  let timeoutId;
  
  const type = () => {
    if (currentIndex < text.length) {
      callback(text.substring(0, currentIndex + 1));
      currentIndex++;
      timeoutId = setTimeout(type, speed);
    }
  };
  
  type();
  
  return () => clearTimeout(timeoutId);
}

/**
 * Fade in animation for elements
 * @param {HTMLElement} element - Element to animate
 * @param {number} duration - Animation duration in ms
 */
export function fadeIn(element, duration = 600) {
  if (!element) return;
  
  element.style.opacity = '0';
  element.style.transition = `opacity ${duration}ms ease-in-out`;
  
  requestAnimationFrame(() => {
    element.style.opacity = '1';
  });
}

/**
 * Slide in animation for elements
 * @param {HTMLElement} element - Element to animate
 * @param {string} direction - Direction: 'up', 'down', 'left', 'right'
 * @param {number} duration - Animation duration in ms
 */
export function slideIn(element, direction = 'up', duration = 600) {
  if (!element) return;
  
  const transforms = {
    up: 'translateY(20px)',
    down: 'translateY(-20px)',
    left: 'translateX(20px)',
    right: 'translateX(-20px)'
  };
  
  element.style.transform = transforms[direction] || transforms.up;
  element.style.opacity = '0';
  element.style.transition = `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`;
  
  requestAnimationFrame(() => {
    element.style.transform = 'translate(0, 0)';
    element.style.opacity = '1';
  });
}
