const btnHamburger = document.getElementById('btn_hamburger');
const navMenu = document.getElementById('nav_menu');
const btntema = document.getElementById('btn_tema');

if (btnHamburger && navMenu) {
    btnHamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

function applyTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    if (btntema) {
        btntema.textContent = dark ? '☀️' : '🌙';
    }
    localStorage.setItem('tema', dark ? 'dark' : 'light');
}

const simpan_tema = localStorage.getItem('tema');
if (simpan_tema === 'dark') {
    applyTheme(true);
}

if (btntema) {
    btntema.addEventListener('click', () => {
        const darkmode = !document.body.classList.contains('dark-mode');
        applyTheme(darkmode);
    });
}