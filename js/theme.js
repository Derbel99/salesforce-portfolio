// Dark Mode Theme Toggle

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const htmlElement = document.documentElement;

    // Initialize theme based on localStorage or system preference
    const initializeTheme = () => {
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme) {
            // Use saved preference
            applyTheme(savedTheme);
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            // Use system preference
            applyTheme('dark');
        } else {
            // Default to light
            applyTheme('light');
        }
    };

    // Apply theme to document
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            htmlElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            updateIcons('dark');
        } else {
            htmlElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            updateIcons('light');
        }
    };

    // Update icon visibility
    const updateIcons = (theme) => {
        if (sunIcon && moonIcon) {
            if (theme === 'dark') {
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
            } else {
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
            }
        }
    };

    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = htmlElement.classList.contains('dark');
            applyTheme(isDark ? 'light' : 'dark');
        });
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });

    // Initialize on page load
    initializeTheme();
});
