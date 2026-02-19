document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const body = document.body;
    const themeToggle = document.getElementById("theme-toggle");
    const fontToggle = document.getElementById("font-toggle");
    const soundToggle = document.getElementById("sound-toggle");

    // ===== Dark Mode Toggle =====
    themeToggle.addEventListener("click", () => {
        const currentTheme = body.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";

        // Update the theme
        body.setAttribute("data-theme", newTheme);

        // Update the icon
        const icon = themeToggle.querySelector("i");
        if (icon) {
            icon.className = newTheme === "light" ? "bx bx-moon" : "bx bx-sun";
        }

        // Save the theme preference to localStorage
        localStorage.setItem("theme", newTheme);
    });

    // Load saved theme preference on page load
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        body.setAttribute("data-theme", savedTheme);

        // Update the icon to match the saved theme
        const icon = themeToggle.querySelector("i");
        if (icon) {
            icon.className = savedTheme === "light" ? "bx bx-moon" : "bx bx-sun";
        }
    }

    // ===== Dyslexic Font Toggle =====
    fontToggle.addEventListener("click", () => {
        const currentFont = body.getAttribute("data-font");
        const newFont = currentFont === "standard" ? "dyslexic" : "standard";

        // Update the font
        body.setAttribute("data-font", newFont);

        // Save the font preference to localStorage
        localStorage.setItem("font", newFont);
    });

    // Load saved font preference on page load
    const savedFont = localStorage.getItem("font");
    if (savedFont) {
        body.setAttribute("data-font", savedFont);
    }

    // ===== Sound Effects Toggle =====
    soundToggle.addEventListener("click", () => {
        const currentSound = body.getAttribute("data-sound");
        const newSound = currentSound === "off" ? "on" : "off";

        // Update the sound setting
        body.setAttribute("data-sound", newSound);

        // Update the icon
        const icon = soundToggle.querySelector("i");
        if (icon) {
            icon.className = newSound === "on" ? "bx bx-volume-full" : "bx bx-volume-mute";
        }

        // Save the sound preference to localStorage
        localStorage.setItem("sound", newSound);
    });

    // Load saved sound preference on page load
    const savedSound = localStorage.getItem("sound");
    if (savedSound) {
        body.setAttribute("data-sound", savedSound);

        // Update the icon to match the saved sound setting
        const icon = soundToggle.querySelector("i");
        if (icon) {
            icon.className = savedSound === "on" ? "bx bx-volume-full" : "bx bx-volume-mute";
        }
    }
});