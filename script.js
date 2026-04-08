// ========== ПРИВЕТСТВЕННОЕ ОКНО И МУЗЫКА ==========
const welcomeModal = document.getElementById('welcomeModal');
const continueBtn = document.getElementById('continueBtn');
const mainContent = document.getElementById('mainContent');
const bgMusic = document.getElementById('bg-music');
let musicStarted = false;

function startMusic() {
    if (musicStarted) return;
    if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.loop = true;
        bgMusic.play().then(() => {
            musicStarted = true;
            console.log("Музыка запущена");
        }).catch(e => console.log("Ошибка запуска музыки:", e));
    }
}

continueBtn.addEventListener('click', () => {
    // Плавно скрываем приветствие
    welcomeModal.style.opacity = '0';
    setTimeout(() => {
        welcomeModal.style.display = 'none';
        mainContent.style.display = 'block';
        // Запускаем музыку после нажатия
        startMusic();
        // Прокрутка к началу контента
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
});

// ========== МОДАЛЬНОЕ ОКНО ДЛЯ СКРИНШОТОВ ==========
function openModal(src) {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImg');
    modal.style.display = 'block';
    modalImg.src = src;
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ========== ПЛАВНЫЙ СКРОЛЛ ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ========== КНОПКИ СКАЧИВАНИЯ ==========
const downloadLinks = document.querySelectorAll('#downloadBtn, #downloadBtn2');
downloadLinks.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        // Укажите правильный путь к вашему .exe файлу
        window.location.href = 'UltimateInstaller.exe';
    });
});