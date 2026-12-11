function toggleTheme() {
    const html = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const currentTheme = html.getAttribute('data-theme');

    if (currentTheme === 'light') {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
        if (themeBtn) {
            themeBtn.textContent = '☀️ Modo Claro';
        }
    } else {
        html.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        if (themeBtn) {
            themeBtn.textContent = '🌙 Modo Escuro';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const themeBtn = document.getElementById('theme-toggle');

    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeBtn) {
            themeBtn.textContent = '🌙 Modo Escuro';
        }
    } else {
        document.documentElement.removeAttribute('data-theme');
        if (themeBtn) {
            themeBtn.textContent = '☀️ Modo Claro';
        }
    }
});
