// Простая система переводов
async function loadTranslations(lang) {
    try {
        const response = await fetch(`/lang/${lang}.json`);
        return await response.json();
    } catch {
        // Если язык не найден, загружаем английский
        const response = await fetch('/lang/en.json');
        return await response.json();
    }
}

async function applyTranslations(lang) {
    const translations = await loadTranslations(lang);
    
    // Обновляем все элементы с data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const keys = element.getAttribute('data-i18n').split('.');
        let value = translations;
        
        for (const key of keys) {
            value = value[key];
            if (!value) break;
        }
        
        if (value) {
            element.textContent = value;
        }
    });
}

// При загрузке страницы
document.addEventListener('DOMContentLoaded', async function() {
    // Определяем язык: из localStorage, из браузера или по умолчанию английский
    let lang = localStorage.getItem('language') || 
               navigator.language.split('-')[0] || 
               'en';
    
    // Поддерживаем только EN и RU пока
    if (!['en', 'ru'].includes(lang)) {
        lang = 'en';
    }
    
    // Применяем переводы
    await applyTranslations(lang);
    
    // Обновляем активную кнопку языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.textContent.includes(lang.toUpperCase())) {
            btn.style.background = '#2c3e50';
            btn.style.color = 'white';
        }
    });
});