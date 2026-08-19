// ==========================================================================
// 1. ЛОГИКА ТЁМНОЙ ТЕМЫ (Работает везде)
// ==========================================================================
const themeBtn = document.getElementById('theme-btn');

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeBtn.textContent = '☀️';
        } else {
            themeBtn.textContent = '🌙';
        }
    });
}

// ==========================================================================
// 2. ЛОГИКА ДЛЯ ОКНА (РАБОТАЕТ ТОЛЬКО НА КНОПКАХ "СМОТРЕТЬ")
// ==========================================================================
const modal = document.getElementById('project-modal');
const closeModal = document.querySelector('.close-btn');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');

// Ищем кнопки "Смотреть" только в секции проектов (карточках)
// Это ГАРАНТИРУЕТ, что кнопку формы скрипт вообще не увидит!
const viewButtons = document.querySelectorAll('.card .btn');

viewButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        
        // Если мы на странице проектов, где текст кнопки "Посмотреть оригинал"
        // Ничего не делаем, даем браузеру открыть картинку
        if (button.textContent.trim() === "Посмотреть оригинал") {
            return; 
        }

        // Если мы на главной и модалка существует
        if (modal) {
            event.preventDefault(); // Отменяем стандартный переход
            
            const card = button.closest('.card');
            if (card) {
                const cardTitle = card.querySelector('h3').textContent;
                const cardDescription = card.querySelector('p').textContent;
                
                modalTitle.textContent = cardTitle;
                modalText.textContent = cardDescription + " Здесь можно разместить подробную информацию о проекте, этапы разработки, отзывы заказчика или добавить дополнительные фотографии.";
                
                modal.style.display = 'block';
            }
        }
    });
});

// Закрываем окно при клике на крестик
if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// Закрываем окно при клике мимо него
window.addEventListener('click', (event) => {
    if (modal && event.target === modal) {
        modal.style.display = 'none';
    }
});
