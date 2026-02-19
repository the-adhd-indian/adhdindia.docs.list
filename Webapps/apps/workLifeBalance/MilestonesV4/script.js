/******************************************************
 * Task Mastery Challenge Lite - JavaScript Code
 * 
 * This script manages the functionality of the game,
 * including task handling, time tracking, scoring,
 * category management, milestone achievements, and UI updates.
 ******************************************************/

/** DOM Elements **/
const stopwatchElement = document.getElementById('stopwatch');
const currentTimeElement = document.getElementById('currentTime');
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskCardsDisplay = document.getElementById('taskCardsDisplay');
const pointsDisplay = document.getElementById('pointsDisplay');
const themeToggle = document.getElementById('themeToggle');
const newGameButton = document.getElementById('newGameButton');
const exportButton = document.getElementById('exportButton');
const taskAddedSound = document.getElementById('taskAddedSound');
const bonusSound = document.getElementById('bonusSound');
const scoringDisplay = document.getElementById('scoringDisplay');
const bonusBar = document.getElementById('bonusBar'); // Renamed from streakBar
const inactivityBar = document.getElementById('inactivityBar');
const totalWorkTimeElement = document.getElementById('totalWorkTime');
const totalPersonalTimeElement = document.getElementById('totalPersonalTime');
const achievementOverlay = document.getElementById('achievementOverlay');
const achievementTitle = document.getElementById('achievementTitle');
const achievementMilestone = document.getElementById('achievementMilestone');
const achievementMessage = document.getElementById('achievementMessage');

/** Game Variables **/
let startTime;                      // Game start time
let totalDuration = 24 * 60 * 60 * 1000; // Total game duration (12 hours)
let tasks = [];                     // Array to store tasks
let points = 0;                     // Player's points
let previousPoints = 0;             // Points before the last update
let theme = 'light';                // Current theme ('light' or 'dark')
let lastTaskTime = null;            // Timestamp of the last task
let bonusDuration = 5 * 60 * 1000; // Bonus duration (5 minutes)
let inactivityDuration = 60 * 60 * 1000; // Inactivity penalty duration (60 minutes)
let totalPersonalTime = 0;          // Total time spent on Personal tasks
let totalWorkTime = 0;              // Total time spent on Work tasks
let achievedMilestones = [];        // Milestones already achieved

/** Timers **/
let stopwatchInterval;              // Interval for updating the stopwatch
let currentTimeInterval;            // Interval for updating the current time
let bonusTimeout;                   // Timeout for bonus expiration
let inactivityTimeout;              // Timeout for inactivity penalty

/** Constants **/

// Maximum time difference for background color transition (1 hour in milliseconds) 
const maxTimeDifference = 1 * 60 * 60 * 1000;

/** HSL Color Definitions **/

// Function to convert Hex to HSL
function hexToHSL(H) {
  // Convert hex to RGB first
  let r = 0, g = 0, b = 0;
  if (H.length === 4) {
    r = "0x" + H[1] + H[1];
    g = "0x" + H[2] + H[2];
    b = "0x" + H[3] + H[3];
  } else if (H.length === 7) {
    r = "0x" + H[1] + H[2];
    g = "0x" + H[3] + H[4];
    b = "0x" + H[5] + H[6];
  }
  r /= 255;
  g /= 255;
  b /= 255;
  let cmin = Math.min(r, g, b),
    cmax = Math.max(r, g, b),
    delta = cmax - cmin,
    h = 0,
    s = 0,
    l = 0;

  // Calculate hue
  if (delta === 0) h = 0;
  else if (cmax === r) h = ((g - b) / delta) % 6;
  else if (cmax === g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;

  h = Math.round(h * 60);
  if (h < 0) h += 360;

  // Calculate lightness
  l = (cmax + cmin) / 2;

  // Calculate saturation
  s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));

  s = +(s * 100).toFixed(1);
  l = +(l * 100).toFixed(1);

  return { h, s, l };
}

// Updated color definitions using the new color palette
const lightModeColors = {
  personal: hexToHSL('#cdd7e1'), // Personal Dominance color
  work: hexToHSL('#d7bebf'),     // Work Dominance color
  neutral: hexToHSL('#f2f2f2'),  // Neutral color
};

const darkModeColors = {
  personal: hexToHSL('#081017'), // Personal Dominance color
  work: hexToHSL('#110404'),     // Work Dominance color
  neutral: hexToHSL('#242424'),  // Neutral color
};

/******************************************************
 * Initialization
 ******************************************************/

/** On Window Load **/
window.onload = function() {
  loadData();             // Load saved data from localStorage
  initializeTimers();     // Start stopwatch and current time intervals
};

/** Initialize Timers **/
function initializeTimers() {
  stopwatchInterval = setInterval(updateStopwatch, 50);   // Update stopwatch every 50ms
  currentTimeInterval = setInterval(updateCurrentTime, 1000); // Update current time every second
}

/** Update Stopwatch **/
function updateStopwatch() {
  const currentTime = Date.now();
  const elapsedTime = currentTime - startTime;
  let timeRemaining = totalDuration - elapsedTime;

  if (timeRemaining <= 0) {
    timeRemaining = 0;
    clearInterval(stopwatchInterval);
    alert('Time is up!');
  }

  const hours = String(Math.floor(timeRemaining / (1000 * 60 * 60))).padStart(2, '0');
  const minutes = String(Math.floor((timeRemaining / (1000 * 60)) % 60)).padStart(2, '0');
  const seconds = String(Math.floor((timeRemaining / 1000) % 60)).padStart(2, '0');
  const milliseconds = String(timeRemaining % 1000).padStart(3, '0');

  stopwatchElement.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
}

/** Update Current Time **/
function updateCurrentTime() {
  const now = new Date();
  currentTimeElement.textContent = `Current Time: ${now.toLocaleTimeString()}`;
}

/******************************************************
 * Task Handling
 ******************************************************/

/** Handle Task Submission **/
taskForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const taskDescription = taskInput.value.trim();
  if (taskDescription === '') return;

  const currentTime = Date.now();
  const timeStamp = new Date().toLocaleTimeString();
  const taskNumber = tasks.length + 1;

  // Calculate time taken since last task or since game start
  let timeTaken;
  if (lastTaskTime) {
    timeTaken = currentTime - lastTaskTime;
  } else {
    // First task: calculate time since game start
    timeTaken = currentTime - startTime;
  }
  lastTaskTime = currentTime;

  // Store previous points before updating
  previousPoints = points;

  // Create and store the task
  const task = createTask(taskNumber, timeStamp, taskDescription, timeTaken);
  tasks.push(task);

  // Calculate points and bonuses
  calculatePoints(timeTaken);

  // Trigger a random effect
  triggerRandomEffect();

  saveData();
  renderTask(task);

  // Update UI elements
  const nextMilestone = getNextMilestone();
  pointsDisplay.textContent = `${points}/${nextMilestone}`;
  taskInput.value = '';
  taskInput.focus();
  taskAddedSound.play();
  resetInactivityTimer();
  startBonusTimer(); // Start or reset the bonus timer
});

/** Calculate Points and Bonuses **/
/** Calculate Points and Bonuses **/
function calculatePoints(timeTaken) {
  const basePoints = 5; // Base points for task completion
  let bonusPoints = 0;

  // Calculate bonus points based on time taken
  if (timeTaken <= 5 * 60 * 1000) { // 5 minutes in milliseconds
    bonusPoints = 10;
  } else if (timeTaken <= 10 * 60 * 1000) { // Between 5 and 10 minutes
    bonusPoints = 7;
  } else if (timeTaken <= 15 * 60 * 1000) { // Between 10 and 15 minutes
    bonusPoints = 5;
  } else {
    bonusPoints = 0; // No bonus for tasks taking longer than 15 minutes
  }

  // Calculate total points earned for the task
  const taskPoints = basePoints + bonusPoints;
  points += taskPoints;

  // Update scoring display
  updateScoringDisplay(bonusPoints, taskPoints);

  // Check for milestones
  checkMilestones(previousPoints, points);
}



/** Update Scoring Display **/
/** Update Scoring Display **/
function updateScoringDisplay(bonusPoints, taskPoints) {
  let bonusMessage = '';

  if (bonusPoints === 10) {
    bonusMessage = 'Incredible!';
  } else if (bonusPoints === 7) {
    bonusMessage = 'Excellent!';
  } else if (bonusPoints === 5) {
    bonusMessage = 'Good work!';
  } else {
    bonusMessage = 'Task completed!';
  }

  scoringDisplay.textContent = `Points Earned: ${taskPoints} | ${bonusMessage}`;
}

/** Function to Trigger Random Effect **/
function triggerRandomEffect() {
  const appDiv = document.getElementById('app');
  const effects = ['ripple-effect', 'wave-effect'];
  const randomEffect = effects[Math.floor(Math.random() * effects.length)];

  // Add the random effect class
  appDiv.classList.add(randomEffect);

  // Remove the class after the animation ends
  appDiv.addEventListener('animationend', function handleAnimationEnd() {
    appDiv.classList.remove(randomEffect);
    appDiv.removeEventListener('animationend', handleAnimationEnd);
  });
}


/** Get Next Milestone **/
function getNextMilestone() {
  const milestonePoints = Object.keys(milestones).map(Number).sort((a, b) => a - b);
  for (let milestone of milestonePoints) {
    if (points < milestone) {
      return milestone;
    }
  }
  // If all milestones are achieved, return the highest milestone plus some increment
  return milestonePoints[milestonePoints.length - 1] + 100;
}

/** Create Task Object **/
function createTask(number, timeStamp, description, timeTaken) {
  return {
    number: number,
    time: timeStamp,
    description: description,
    points: points,
    category: null, // Default category
    timeTaken: timeTaken,
  };
}

/** Render Task Card **/
function renderTask(task) {
  // Create task card element
  const taskCard = document.createElement('div');
  taskCard.classList.add('task-card');

  // Time taken text
  const timeTakenText = `Time Taken: ${formatTime(task.timeTaken)}`;

  // Inner HTML of the task card
  taskCard.innerHTML = `
    <div class="task-number">#${task.number}</div>
    <div class="task-time">${task.time}</div>
    <div class="task-description">${task.description}</div>
    <div class="task-time-taken">${timeTakenText}</div>
    <div class="task-category">
      Category:
      <button class="category-button personal" data-category="Personal">Rest</button>
      <button class="category-button work" data-category="Work">Work</button>
    </div>
  `;

  // Handle category buttons
  handleCategoryButtons(task, taskCard);

  // Add task card to display
  taskCardsDisplay.insertBefore(taskCard, taskCardsDisplay.firstChild);
}

/** Handle Category Buttons **/
function handleCategoryButtons(task, taskCard) {
  const categoryButtons = taskCard.querySelectorAll('.category-button');

  categoryButtons.forEach(button => {
    // Set initial selected category
    if (button.dataset.category === task.category) {
      button.classList.add('selected-category');
    }

    // Category selection event
    button.addEventListener('click', function() {
      updateCategory(task, this.dataset.category);
      updateCategoryButtons(categoryButtons, task.category);
      updateBackgroundColor();
      updateTotalTimeDisplays();
      saveData();
    });
  });
}

/** Update Task Category **/
function updateCategory(task, newCategory) {
  // Remove time from previous category
  if (task.category === 'Personal') {
    totalPersonalTime -= task.timeTaken;
  } else if (task.category === 'Work') {
    totalWorkTime -= task.timeTaken;
  }

  // Update category
  task.category = newCategory;

  // Add time to new category
  if (task.category === 'Personal') {
    totalPersonalTime += task.timeTaken;
  } else if (task.category === 'Work') {
    totalWorkTime += task.timeTaken;
  }

  // Update total time displays
  updateTotalTimeDisplays();
}

/** Update Category Buttons Styles **/
function updateCategoryButtons(categoryButtons, selectedCategory) {
  categoryButtons.forEach(btn => {
    if (btn.dataset.category === selectedCategory) {
      btn.classList.add('selected-category');
    } else {
      btn.classList.remove('selected-category');
    }
  });
}

/******************************************************
 * Milestone Achievement Feature
 ******************************************************/

/** Milestone Achievements **/

// Milestone numbers and their messages
const milestones = {
  7: [
    "Lucky Number 7! Fortune favors the brave!",
    "You've hit 7! Luck is on your side!",
    "Seven is your lucky charm—keep going!",
    "Lucky 7 unlocked! Your journey is charmed!",
    "7! A number full of luck and possibilities!"
  ],
  13: [
    "13—superstition can’t stop you!",
    "You've conquered 13! Bad luck is no match for you!",
    "13 might be unlucky for some, but you’ve mastered it!",
    "Achievement Unlocked: 13! Breaking the bad luck streak!",
    "13—unlucky? Not for you! You're unstoppable."
  ],
  23: [
    "23! You’re now part of the secret club—keep your eyes open!",
    "The mystery of 23 is yours! What secrets will you uncover?",
    "Achievement 23 unlocked! Things are about to get interesting...",
    "23—a number filled with mystery and conspiracy. Proceed wisely!",
    "You've cracked the 23rd code! Who knows what comes next?"
  ],
  42: [
    "You've reached 42, the answer to life, the universe, and everything!",
    "42! Hitchhiker’s Guide approved—your journey is epic!",
    "42 points! You've unlocked the ultimate answer!",
    "42—don’t panic, you've just unlocked greatness!",
    "Achievement 42 unlocked! The universe salutes you!"
  ],
  69: [
    "You’ve hit 69! Nice. 😉",
    "69! A milestone that's all about getting into position!",
    "69! The perfect position—right in your face!",
    "69! You're in a good position! 😉",
    "69 unlocked! The perfect balance—face to face and in the action!"
  ],
  108: [
    "108 points! You've reached spiritual harmony—your journey is blessed.",
    "Achievement 108 unlocked! The universe aligns with you.",
    "108—you're on a path to inner peace and success!",
    "You've hit 108! The number of spiritual completion.",
    "Achievement unlocked: 108! Continue your harmonious journey."
  ],
  420: [
    "420! Time to chill and celebrate—good vibes only!",
    "Achievement unlocked: 420! Take a moment to enjoy the view.",
    "420! A classic milestone—sit back and relax!",
    "You’ve reached 420! Light up the celebration!",
    "420! Unlocked and cruising in style—stay cool!"
  ],
  666: [
    "666! You’ve unlocked the devilish side of luck!",
    "666—don’t worry, it's just a fun milestone! Keep going!",
    "Achievement 666 unlocked! Things are about to get wild!",
    "666—proceed with caution, but you’re on the right path!",
    "666 unlocked! The devil’s in the details—keep pushing forward!"
  ],
  999: [
    "999! You’ve reached the pinnacle of good fortune. Almost divine!",
    "Achievement 999 unlocked! The opposite of evil—keep shining!",
    "999! You’re reaching the highest levels of success!",
    "999—close to perfection! Keep up the incredible work.",
    "Achievement unlocked: 999! A step away from ultimate greatness!"
  ]
};

/** Function to Check for Milestones **/
function checkMilestones(previousPoints, newPoints) {
  for (let milestone of Object.keys(milestones).map(Number)) {
    if (previousPoints < milestone && newPoints >= milestone && !achievedMilestones.includes(milestone)) {
      achievedMilestones.push(milestone);
      displayAchievement(milestone);
      break; // Only trigger one milestone at a time
    }
  }
}

/** Function to Display the Achievement Overlay **/
function displayAchievement(milestone) {
  // Set the texts
  achievementTitle.textContent = "Achievement Unlocked!";
  achievementMilestone.textContent = `Points: ${milestone}`;

  // Select a random message
  const messages = milestones[milestone];
  const randomIndex = Math.floor(Math.random() * messages.length);
  const message = messages[randomIndex];
  achievementMessage.textContent = message;

  // Show the overlay
  achievementOverlay.classList.add('show');

  // Hide the overlay after 2 seconds
  setTimeout(() => {
    achievementOverlay.classList.remove('show');
  }, 2000);
}

/******************************************************
 * Data Persistence
 ******************************************************/

/** Load Data from Local Storage **/
function loadData() {
  const savedStartTime = localStorage.getItem('startTime');
  const savedTasks = JSON.parse(localStorage.getItem('tasks'));
  const savedPoints = localStorage.getItem('points');
  const savedTheme = localStorage.getItem('theme');
  const savedLastTaskTime = localStorage.getItem('lastTaskTime');
  const savedAchievedMilestones = JSON.parse(localStorage.getItem('achievedMilestones'));

  // Initialize start time
  startTime = savedStartTime ? parseInt(savedStartTime, 10) : Date.now();
  if (!savedStartTime) localStorage.setItem('startTime', startTime);

  // Reset total times
  totalPersonalTime = 0;
  totalWorkTime = 0;

  // Load tasks
  if (savedTasks) {
    tasks = savedTasks;
    tasks.forEach(task => {
      task.timeTaken = Number(task.timeTaken);
      renderTask(task);
      updateTotalTimes(task);
    });
  }

  // Load points
  if (savedPoints) {
    points = parseInt(savedPoints, 10);
    const nextMilestone = getNextMilestone();
    pointsDisplay.textContent = `${points}/${nextMilestone}`;
  }

  // Load achieved milestones
  if (savedAchievedMilestones) {
    achievedMilestones = savedAchievedMilestones;
  }

  // Update previousPoints
  previousPoints = points;

  // Load theme
  if (savedTheme) {
    theme = savedTheme;
    document.body.classList.toggle('light', theme === 'light');
    document.body.classList.toggle('dark', theme === 'dark');
    themeToggle.textContent = theme === 'light' ? 'Dark Mode' : 'Light Mode';
  }

  // Load last task time
  if (savedLastTaskTime) {
    lastTaskTime = parseInt(savedLastTaskTime, 10);
    restartInactivityTimer();
    restartBonusTimer();
  }

  // Update background color and total time displays
  updateBackgroundColor();
  updateTotalTimeDisplays();
}

/** Save Data to Local Storage **/
function saveData() {
  localStorage.setItem('startTime', startTime);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  localStorage.setItem('points', points);
  localStorage.setItem('theme', theme);
  localStorage.setItem('achievedMilestones', JSON.stringify(achievedMilestones));
  if (lastTaskTime) {
    localStorage.setItem('lastTaskTime', lastTaskTime);
  } else {
    localStorage.removeItem('lastTaskTime');
  }
}

/******************************************************
 * Theme and UI Controls
 ******************************************************/

/** Handle Theme Toggle **/
themeToggle.addEventListener('click', function() {
  theme = theme === 'light' ? 'dark' : 'light';
  document.body.classList.toggle('light', theme === 'light');
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.textContent = theme === 'light' ? 'Dark Mode' : 'Light Mode';
  localStorage.setItem('theme', theme);
  updateBackgroundColor();
});

/** Handle New Game Button **/
newGameButton.addEventListener('click', function() {
  if (confirm('Are you sure you want to start a new game? This will reset all progress.')) {
    localStorage.clear();
    location.reload();
  }
});

/** Handle Export Tasks Button **/
exportButton.addEventListener('click', function() {
  exportTasks();
});

/** Export Tasks as Markdown Table **/
function exportTasks() {
  if (tasks.length === 0) {
    alert('No tasks to export.');
    return;
  }

  // Markdown table headers
  let taskData = `| Task Number | Time | Description | Points Earned | Category | Time Taken |\n`;
  taskData += `|-------------|------|-------------|---------------|----------|------------|\n`;

  // Table rows
  tasks.forEach(task => {
    const timeTakenText = formatTime(task.timeTaken);
    taskData += `| ${task.number} | ${task.time} | ${escapeMarkdown(task.description)} | ${task.points} | ${task.category || 'Uncategorized'} | ${timeTakenText} |\n`;
  });

  // Create and download the file
  downloadFile(taskData, `tasks_${getCurrentFormattedDate()}.md`, 'text/markdown');
}

/** Download File **/
function downloadFile(content, filename, contentType) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** Escape Markdown Characters **/
function escapeMarkdown(text) {
  return text.replace(/\|/g, '\\|');
}

/** Get Current Formatted Date **/
function getCurrentFormattedDate() {
  return new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
}

/******************************************************
 * Timers and Bonus Timer
 ******************************************************/

/** Start Bonus Timer **/
function startBonusTimer(remainingTime = bonusDuration) {
  bonusBar.style.transition = 'none';
  bonusBar.style.width = '100%';

  // Start animation
  setTimeout(() => {
    bonusBar.style.transition = `width ${remainingTime}ms linear`;
    bonusBar.style.width = '0%';
  }, 50);

  // Set bonus timeout
  clearTimeout(bonusTimeout);
  bonusTimeout = setTimeout(() => {
    bonusBar.style.transition = 'none';
    bonusBar.style.width = '0%';
    // No additional action needed when bonus time expires
  }, remainingTime);
}

/** Restart Bonus Timer **/
function restartBonusTimer() {
  const timeSinceLastTask = Date.now() - lastTaskTime;
  const remainingBonusTime = bonusDuration - timeSinceLastTask;
  if (remainingBonusTime > 0) {
    startBonusTimer(remainingBonusTime);
  } else {
    bonusBar.style.transition = 'none';
    bonusBar.style.width = '0%';
  }
}

/** Reset Inactivity Timer **/
function resetInactivityTimer() {
  clearTimeout(inactivityTimeout);
  startInactivityTimer(inactivityDuration);
}

/** Start Inactivity Timer **/
function startInactivityTimer(duration) {
  // Reset inactivity bar
  inactivityBar.style.transition = 'none';
  inactivityBar.style.width = '100%';

  // Start animation
  setTimeout(() => {
    inactivityBar.style.transition = `width ${duration}ms linear`;
    inactivityBar.style.width = '0%';
  }, 50);

  // Set penalty timeout
  inactivityTimeout = setTimeout(() => {
    applyInactivityPenalty();
    inactivityBar.style.transition = 'none';
    inactivityBar.style.width = '0%';
  }, duration);
}

/** Apply Inactivity Penalty **/
function applyInactivityPenalty() {
  const penaltyPoints = 100;
  points = Math.max(points - penaltyPoints, 0);
  const nextMilestone = getNextMilestone();
  pointsDisplay.textContent = `${points}/${nextMilestone}`;
  alert(`You have been inactive for 30 minutes. ${penaltyPoints} points have been deducted.`);
  saveData();
}

/** Restart Inactivity Timer **/
function restartInactivityTimer() {
  const timeSinceLastTask = Date.now() - lastTaskTime;

  const remainingInactivityTime = inactivityDuration - timeSinceLastTask;
  if (remainingInactivityTime > 0) {
    startInactivityTimer(remainingInactivityTime);
  } else {
    applyInactivityPenalty();
  }
}

/******************************************************
 * Background Color and Time Tracking
 ******************************************************/

/** Update Total Times Based on Task **/
function updateTotalTimes(task) {
  if (task.category && task.timeTaken) {
    if (task.category === 'Personal') {
      totalPersonalTime += task.timeTaken;
    } else if (task.category === 'Work') {
      totalWorkTime += task.timeTaken;
    }
  }
}

/** Update Background Color **/
function updateBackgroundColor() {
  // Calculate time difference
  let timeDifference = totalPersonalTime - totalWorkTime;

  // Cap time difference
  timeDifference = Math.max(Math.min(timeDifference, maxTimeDifference), -maxTimeDifference);

  // Calculate ratio for interpolation
  let ratio = timeDifference / maxTimeDifference; // Ratio in [-1, 1]

  // Get colors based on theme
  const colors = theme === 'light' ? lightModeColors : darkModeColors;

  // Determine target color
  let targetColor;
  if (ratio > 0) {
    // More time in Personal
    targetColor = interpolateHSL(colors.neutral, colors.personal, ratio);
  } else if (ratio < 0) {
    // More time in Work
    targetColor = interpolateHSL(colors.neutral, colors.work, -ratio);
  } else {
    // Equal time
    targetColor = colors.neutral;
  }

  // Apply background color
  document.body.style.backgroundColor = `hsl(${targetColor.h}, ${targetColor.s}%, ${targetColor.l}%)`;
}

/** Interpolate Between Two HSL Colors **/
function interpolateHSL(color1, color2, ratio) {
  ratio = Math.max(Math.min(ratio, 1), 0);

  // Interpolate Hue with wrapping
  let h;
  const deltaH = ((color2.h - color1.h + 360) % 360 + 360) % 360;
  if (deltaH > 180) {
    h = (color1.h - (360 - deltaH) * ratio + 360) % 360;
  } else {
    h = (color1.h + deltaH * ratio) % 360;
  }

  // Interpolate Saturation and Lightness
  const s = color1.s + (color2.s - color1.s) * ratio;
  const l = color1.l + (color2.l - color1.l) * ratio;

  return { h, s, l };
}

/** Update Total Time Displays **/
function updateTotalTimeDisplays() {
  totalWorkTimeElement.textContent = `Work Time: ${formatTime(totalWorkTime, true)}`;
  totalPersonalTimeElement.textContent = `Personal Time: ${formatTime(totalPersonalTime, true)}`;
}

/** Format Time in h m s **/
function formatTime(timeInMillis, shortFormat = false) {
  const hours = Math.floor(timeInMillis / (1000 * 60 * 60));
  const minutes = Math.floor((timeInMillis / (1000 * 60)) % 60);
  const seconds = Math.floor((timeInMillis / 1000) % 60);

  if (shortFormat) {
    return `${hours}h ${minutes}m`;
  } else {
    return `${hours}h ${minutes}m ${seconds}s`;
  }
}

/******************************************************
 * Accessibility
 ******************************************************/

/** Accessibility: Keyboard Navigation **/
taskInput.addEventListener('keydown', function(event) {
  if (event.key === 'Tab') {
    event.preventDefault();
    themeToggle.focus();
  }
});

themeToggle.addEventListener('keydown', function(event) {
  if (event.key === 'Tab') {
    event.preventDefault();
    newGameButton.focus();
  }
});

newGameButton.addEventListener('keydown', function(event) {
  if (event.key === 'Tab') {
    event.preventDefault();
    exportButton.focus();
  }
});

exportButton.addEventListener('keydown', function(event) {
  if (event.key === 'Tab') {
    event.preventDefault();
    taskInput.focus();
  }
});
