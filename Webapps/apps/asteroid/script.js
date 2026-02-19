// Load the start music, background music, and earth congratulation music
const startMusic = new Audio('audio/start.mp3');
const backgroundMusic = new Audio('audio/background.mp3');
backgroundMusic.loop = true; // Ensures the music loops continuously
const earthMusic = new Audio('audio/earth.mp3'); // Music to play when all asteroids are destroyed

// When the page loads, play the start music
window.onload = function() {
    startMusic.play(); // Play the start music when the page is loaded
};

// Variables to store game state
let gameDuration = 0;
let asteroidsCount = 0;
let asteroidNames = [];
let lives = 3;
let destroyedCount = 0;
let timerInterval;
let tasks = [];

// Get references to important DOM elements
const gameContainer = document.getElementById('game-container');
const earth = document.getElementById('earth');
const livesDisplay = document.getElementById('lives');
const destroyedDisplay = document.getElementById('destroyed');
const timerDisplay = document.getElementById('timer');
const nameInputsContainer = document.getElementById('nameInputs');
const newTaskInput = document.getElementById('new-task');

// Start the game when the "Start Game" button is clicked
document.getElementById('startButton').addEventListener('click', startGame);

// Function to generate input fields for asteroid names based on the number of asteroids
document.getElementById('asteroidInput').addEventListener('input', generateNameInputs);

// Function to add a new task during gameplay
newTaskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && newTaskInput.value.trim()) {
        const newTask = newTaskInput.value.trim();
        // Add the new task to the game state
        tasks.push(newTask);
        // Display the new task to the player
        const newTaskElement = document.createElement('div');
        newTaskElement.textContent = newTask;
        nameInputsContainer.appendChild(newTaskElement);
        // Create a new asteroid for the new task
        createAsteroid(newTask);
        newTaskInput.value = ''; // Clear the input box
    }
});

// Function to generate input fields for asteroid names based on the number of asteroids
function generateNameInputs() {
    // Get current names from the existing input fields
    const currentNames = [];
    const existingInputs = document.querySelectorAll('.asteroidNameInput');
    existingInputs.forEach((input, index) => {
        currentNames[index] = input.value;
    });
    nameInputsContainer.innerHTML = '';
    const count = parseInt(document.getElementById('asteroidInput').value);
    for (let i = 0; i < count; i++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = `Asteroid ${i + 1} Name`;
        input.classList.add('asteroidNameInput');
        // If a name exists for this input, populate it
        if (currentNames[i] !== undefined) {
            input.value = currentNames[i];
        }
        nameInputsContainer.appendChild(input);
    }
}

// Function to start the game
function startGame() {
    // Convert the game duration from minutes to seconds
    gameDuration = parseInt(document.getElementById('timeInput').value) * 60;
    // Get the number of asteroids from the input field
    asteroidsCount = parseInt(document.getElementById('asteroidInput').value);
    // Get the names of the asteroids from the input fields
    asteroidNames = Array.from(document.getElementsByClassName('asteroidNameInput')).map(input => input.value);
    // Check if the game settings are valid
    if (!gameDuration || !asteroidsCount || asteroidNames.includes('')) {
        alert('Please enter valid game settings and unique names for all asteroids.');
        return;
    }
    // Start the crossfade between start music and background music
    crossfadeMusic(startMusic, backgroundMusic);
    // Hide the controls and show the timer
    document.getElementById('controls').style.display = 'none';
    document.getElementById('timer').style.visibility = 'visible';
    // Reset the game state
    resetGame();
    // Create the asteroids and start the game timer
    createAsteroids();
    startTimer();
}

// Function to create asteroids at the start of the game
function createAsteroids() {
    let asteroidElements = [];
    // Array to store the created asteroid elements
    const asteroidImages = ['graphic/a1.png', 'graphic/a2.png', 'graphic/a3.png'];
    // Array of asteroid image paths
    asteroidNames.forEach((name, index) => {
        const asteroid = document.createElement('div');
        asteroid.classList.add('asteroid');
        // Add the asteroid class to the element
        asteroid.innerText = name;
        // Set the asteroid name
        // Randomly select an asteroid image
        const randomImage = asteroidImages[Math.floor(Math.random() * asteroidImages.length)];
        asteroid.style.backgroundImage = `url('${randomImage}')`;
        // Set the background image
        positionAsteroidAtScreenEdge(asteroid, asteroidElements);
        // Position the asteroid at the edge of the screen
        gameContainer.appendChild(asteroid);
        // Add the asteroid to the game container
        asteroidElements.push(asteroid);
        // Add the asteroid to the array
        // Add an event listener to destroy the asteroid when clicked
        asteroid.addEventListener('click', () => {
            destroyAsteroid(asteroid);
        });
        // Move the asteroid toward Earth over the duration of the game
        moveAsteroidTowardEarth(asteroid, gameDuration);
    });
}

// Function to position asteroids at the edge of the screen without overlapping
function positionAsteroidAtScreenEdge(asteroid, asteroidElements) {
    const asteroidRadius = 50;
    // Assuming asteroid diameter is 100px
    const padding = 20;
    // Minimum space between asteroids
    let isOverlapping;
    let x, y;
    // Loop to find a non-overlapping position for the asteroid
    do {
        isOverlapping = false;
        const edge = Math.floor(Math.random() * 4);
        // Randomly choose an edge: 0: top, 1: right, 2: bottom, 3: left
        switch (edge) {
            case 0:
                // top
                x = Math.random() * (window.innerWidth - asteroidRadius * 2);
                y = 0;
                break;
            case 1:
                // right
                x = window.innerWidth - asteroidRadius * 2;
                y = Math.random() * (window.innerHeight - asteroidRadius * 2);
                break;
            case 2:
                // bottom
                x = Math.random() * (window.innerWidth - asteroidRadius * 2);
                y = window.innerHeight - asteroidRadius * 2;
                break;
            case 3:
                // left
                x = 0;
                y = Math.random() * (window.innerHeight - asteroidRadius * 2);
                break;
        }
        asteroid.style.left = `${x}px`;
        asteroid.style.top = `${y}px`;
        // Check for overlaps with existing asteroids
        for (let other of asteroidElements) {
            const otherRect = other.getBoundingClientRect();
            const otherX = otherRect.left + otherRect.width / 2;
            const otherY = otherRect.top + otherRect.height / 2;
            const distance = Math.sqrt(Math.pow(x + asteroidRadius - otherX, 2) + Math.pow(y + asteroidRadius - otherY, 2));
            if (distance < asteroidRadius * 2 + padding) {
                isOverlapping = true;
                // Mark as overlapping and retry positioning
                break;
            }
        }
    } while (isOverlapping);
}

// Function to move asteroids toward Earth over the duration of the game
function moveAsteroidTowardEarth(asteroid, duration) {
    const earthCenterX = window.innerWidth / 2;
    // X-coordinate of Earth's center
    const earthCenterY = window.innerHeight / 2;
    // Y-coordinate of Earth's center
    const asteroidRect = asteroid.getBoundingClientRect();
    // Get asteroid's current position
    const asteroidCenterX = asteroidRect.left + asteroidRect.width / 2;
    const asteroidCenterY = asteroidRect.top + asteroidRect.height / 2;
    const deltaX = earthCenterX - asteroidCenterX;
    // Distance to move along X-axis
    const deltaY = earthCenterY - asteroidCenterY;
    // Distance to move along Y-axis
    // Animate the asteroid's movement toward Earth
    const animation = asteroid.animate([
        { transform: `translate(0px, 0px)` },
        { transform: `translate(${deltaX}px, ${deltaY}px)` }
    ], {
        duration: duration * 1000,
        // Duration in milliseconds
        easing: 'linear'
        // Linear movement to match the new feature
    });
    // When the animation finishes, check if the asteroid hit Earth
    animation.onfinish = () => {
        if (gameContainer.contains(asteroid)) {
            hitEarth(asteroid);
        }
    };
    // Store the animation object for future reference (useful for adjustment)
    asteroid.animation = animation;
}

// Function to destroy an asteroid when clicked
function destroyAsteroid(asteroid) {
    destroyedCount++;
    // Increment destroyed asteroid count
    updateStats();
    // Update the stats display
    asteroid.classList.add('exploding');
    // Add exploding class for visual effect
    setTimeout(() => {
        asteroid.remove();
        // Remove the asteroid after the explosion
        // Check if all asteroids are destroyed
        if (destroyedCount === asteroidsCount) {
            allAsteroidsDestroyed();
        }
    }, 500);
    playSound('destroy');
    // Play destruction sound
}

// Function to handle when all asteroids are destroyed
function allAsteroidsDestroyed() {
    clearInterval(timerInterval);
    // Stop the timer
    fadeOutElement(timerDisplay);
    // Fade out the timer
    // Display the congratulatory message
    const congratsMessage = document.createElement('div');
    congratsMessage.innerText = "The Earth is safe!";
    congratsMessage.classList.add('congrats-message');
    gameContainer.appendChild(congratsMessage);
    // Crossfade background music with earth music
    crossfadeMusic(backgroundMusic, earthMusic);
    // Display the score below the Earth
    const scoreMessage = document.createElement('div');
    scoreMessage.innerText = `Score: ${destroyedCount}`;
    scoreMessage.classList.add('score-message');
    gameContainer.appendChild(scoreMessage);
}

// Function to handle an asteroid hitting Earth
function hitEarth(asteroid) {
    asteroid.remove();
    // Remove the asteroid
    lives--;
    // Decrease the player's lives
    updateStats();
    // Update the stats display
    // Play the hit sound
    const hitSound = new Audio('audio/hit.mp3');
    hitSound.play();
    // Play the hit sound effect
    if (lives <= 0) {
        endGame();
        // End the game if no lives are left
    }
}

// Function to update the lives and destroyed stats on the screen
function updateStats() {
    livesDisplay.innerText = lives;
    // Update lives display
    destroyedDisplay.innerText = destroyedCount;
    // Update destroyed count display
}

// Function to start the game timer
function startTimer() {
    clearInterval(timerInterval);
    // Clear the existing timer interval
    let timeLeft = gameDuration;
    // Set the initial time left
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // Clear the timer when time is up
            endGame();
            // End the game when the timer runs out
        } else {
            timeLeft--;
            timerDisplay.innerText = formatTime(timeLeft);
            // Update the timer display
        }
    }, 1000);
}

// Function to format time for the timer display (mm:ss)
function formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
}

// Function to fade out an element
function fadeOutElement(element) {
    element.style.transition = "opacity 1s ease";
    element.style.opacity = 0;
    setTimeout(() => {
        element.style.visibility = "hidden";
    }, 1000);
}

// Function to end the game
function endGame() {
    clearInterval(timerInterval);
    // Stop the timer
    // Removed the alert window as per the new update
    // Save game progress
    saveProgress();
}

// Function to play sound effects
function playSound(type) {
    const sound = new Audio(`audio/${type}.mp3`);
    // Load the appropriate sound file
    sound.play();
    // Play the sound
}

// Function to save game progress (not fully implemented)
function saveProgress() {
    const gameState = {
        lives: lives,
        destroyedCount: destroyedCount,
        timeLeft: gameDuration - (gameDuration - parseInt(timerDisplay.innerText.split(':').join('')))
    };
    localStorage.setItem('gameState', JSON.stringify(gameState));
    // Save the game state to local storage
}

// Function to reset the game state
function resetGame() {
    lives = 3;
    // Reset lives
    destroyedCount = 0;
    // Reset destroyed asteroid count
    updateStats();
    // Update the stats display
    gameContainer.innerHTML = '';
    // Clear the game container
    gameContainer.appendChild(earth);
    // Re-add the earth element to the game container
}

// Function to crossfade music tracks
function crossfadeMusic(fromTrack, toTrack) {
    const fadeDuration = 3000;
    // Duration of the crossfade in milliseconds (3 seconds)
    const fadeSteps = 30;
    // Number of steps in the fade
    const fadeStepTime = fadeDuration / fadeSteps;
    // Time per step
    // Initialize the new track's volume to 0 if it's starting
    if (toTrack.volume === 0) {
        toTrack.volume = 0;
    }
    toTrack.play();
    // Start the new track
    let step = 0;
    const fadeInterval = setInterval(() => {
        step++;
        // Gradually decrease the old track's volume
        fromTrack.volume = Math.max(0, 1 - step / fadeSteps);
        // Gradually increase the new track's volume
        toTrack.volume = Math.min(1, step / fadeSteps);
        if (step >= fadeSteps) {
            clearInterval(fadeInterval);
            // Stop the interval once crossfade is complete
            fromTrack.pause();
            // Pause the old track
            fromTrack.currentTime = 0;
            // Reset the old track for next time
        }
    }, fadeStepTime);
}

// Function to create a new asteroid
function createAsteroid(name) {
    const asteroid = document.createElement('div');
    asteroid.classList.add('asteroid');
    // Add the asteroid class to the element
    asteroid.innerText = name;
    // Set the asteroid name
    // Randomly select an asteroid image
    const asteroidImages = ['graphic/a1.png', 'graphic/a2.png', 'graphic/a3.png'];
    const randomImage = asteroidImages[Math.floor(Math.random() * asteroidImages.length)];
    asteroid.style.backgroundImage = `url('${randomImage}')`;
    // Set the background image
    positionAsteroidAtScreenEdge(asteroid, []);
    // Position the asteroid at the edge of the screen
    gameContainer.appendChild(asteroid);
    // Add the asteroid to the game container
    // Add an event listener to destroy the asteroid when clicked
    asteroid.addEventListener('click', () => {
        destroyAsteroid(asteroid);
    });
    // Move the asteroid toward Earth over the duration of the game
    moveAsteroidTowardEarth(asteroid, gameDuration);
}

window.onload = function() {
    const muteButton = document.getElementById('mute-button');
    if (muteButton) {
        muteButton.addEventListener('click', () => {
            backgroundMusic.muted = !backgroundMusic.muted;
            if (backgroundMusic.muted) {
                muteButton.textContent = 'Unmute';
            } else {
                muteButton.textContent = 'Mute';
            }
        });
    } else {
        console.log('Mute button not found');
    }
};