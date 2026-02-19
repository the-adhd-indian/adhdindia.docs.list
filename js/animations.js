document.addEventListener('DOMContentLoaded', () => {
    // Sound effects configuration
    const sounds = {
      click: document.getElementById('clickSound'),
      success: document.getElementById('successSound'),
      error: document.getElementById('errorSound'),
      typing: document.getElementById('typingSound')
    };
  
    // Check if sound is enabled
    function isSoundEnabled() {
      return document.body.getAttribute('data-sound') === 'on';
    }
  
    // Play sound if enabled
    function playSound(soundName) {
      if (isSoundEnabled() && sounds[soundName]) {
        try {
          sounds[soundName].currentTime = 0;
          sounds[soundName].play().catch(err => {
            console.log('Audio playback error:', err.message);
            // Continue execution silently
          });
        } catch (err) {
          console.log('Audio error:', err.message);
          // Continue execution silently
        }
      }
    }
  
    // Button hover animations
    document.querySelectorAll('.action-btn, .pill-btn, .icon-btn, .card-btn').forEach(button => {
      button.addEventListener('mouseenter', () => {
        button.classList.add('bounce');
      });
      
      button.addEventListener('mouseleave', () => {
        button.classList.remove('bounce');
      });
      
      button.addEventListener('click', () => {
        playSound('click');
      });
    });
  
    // Form input animations
    document.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
      });
      
      if (input.tagName !== 'SELECT') {
        input.addEventListener('keydown', () => {
          playSound('typing');
        });
      }
    });
  
    // Swap creator avatar
    const avatarSwapBtn = document.querySelector('.avatar-swap-btn');
    const creatorAvatar = document.getElementById('creator-avatar');
    
    if (avatarSwapBtn && creatorAvatar) {
      const avatars = [
        'assets/impulse-avatars-bgs/impulse-avatar-1.gif',
        'assets/impulse-avatars-bgs/impulse-avatar-2.gif',
        'assets/impulse-avatars-bgs/impulse-avatar-3.gif',
        'assets/impulse-avatars-bgs/impulse-avatar-4.gif',
        'assets/impulse-avatars-bgs/impulse-avatar-5.gif'
      ];
      let currentAvatarIndex = 0;
      
      avatarSwapBtn.addEventListener('click', () => {
        currentAvatarIndex = (currentAvatarIndex + 1) % avatars.length;
        creatorAvatar.classList.add('pulse');
        
        setTimeout(() => {
          creatorAvatar.src = avatars[currentAvatarIndex];
        }, 150);
        
        setTimeout(() => {
          creatorAvatar.classList.remove('pulse');
        }, 600);
        
        playSound('click');
      });
    }
  
    // Launch confetti for search results
    window.launchConfetti = () => {
      const confettiContainer = document.getElementById('confetti-container');
      if (!confettiContainer) return;
      
      const colors = ['#4d4af0', '#ff7a33', '#22c55e', '#3b82f6']; 
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: colors,
        disableForReducedMotion: true,
        zIndex: 2000
      });
      
      playSound('success');
    };

    // Typewriter effect for hero section
    function initTypingEffect() {
      const professionText = document.getElementById("profession-text");
      const professions = ["Psychologists", "Therapists", "Doctors", "Psychs", "Psychiatrists", "Specialists"];
      let currentIndex = 0;
      
      // Type a word character by character
      function typeWord(word, callback) {
        let charIndex = 0;
        professionText.textContent = "";
        professionText.classList.add("typing");
        
        function typeChar() {
          if (charIndex < word.length) {
            professionText.textContent += word.charAt(charIndex);
            charIndex++;
            
            // Play typing sound if available and enabled
            if (document.body.getAttribute("data-sound") === "on") {
              if (window.playTypingSound) window.playTypingSound();
            }
            
            setTimeout(typeChar, 100); // Speed of typing
          } else {
            professionText.classList.add("highlight");
            setTimeout(() => {
              professionText.classList.remove("highlight", "typing");
              if (callback) callback();
            }, 1500); // Pause before deleting
          }
        }
        
        typeChar();
      }
      
      // Delete a word character by character
      function deleteWord(callback) {
        let text = professionText.textContent;
        professionText.classList.add("typing", "deleting");
        
        function deleteChar() {
          if (text.length > 0) {
            text = text.slice(0, -1);
            professionText.textContent = text;
            setTimeout(deleteChar, 50); // Speed of deletion
          } else {
            professionText.classList.remove("typing", "deleting");
            setTimeout(() => {
              if (callback) callback();
            }, 500); // Pause after deletion
          }
        }
        
        deleteChar();
      }
      
      // Start the cycle of typing and deleting
      function nextWord() {
        const word = professions[currentIndex];
        
        typeWord(word, function() {
          deleteWord(function() {
            currentIndex = (currentIndex + 1) % professions.length;
            nextWord();
          });
        });
      }
      
      // Start the effect with a small delay
      setTimeout(nextWord, 5000); // Initial delay of 5 seconds
    }

    // Initialize typing effect only if the element exists
    const professionTextElement = document.getElementById('profession-text');
    if (professionTextElement) {
        initTypingEffect();
    }
});