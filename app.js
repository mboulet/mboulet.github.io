document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Light-Dark Theme Configuration
  // ==========================================
  const themeBtn = document.getElementById('theme-btn');
  const htmlElement = document.documentElement;

  // Initialize theme from storage or system preferences
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  } else {
    htmlElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
  }

  // Toggle theme click listener
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
});
