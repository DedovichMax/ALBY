let languages = ['en', 'de', 'es', 'fr', 'ja', 'pt'];

function getLanguage() {
    let urlLang = window.location.search.split('lang=')[1];
    if (urlLang && languages.includes(urlLang)) {
        return urlLang;
    }

    let browserLang = navigator.language.split('-')[0];
    if (languages.includes(browserLang)) {
        return browserLang;
    }

    return 'en';
}

function loadTranslations(lang, callback) {
    let xhr = new XMLHttpRequest();
    xhr.open('GET', 'locales/' + lang + '.json', true);
    xhr.onload = function() {
        if (xhr.status === 200) {
            callback(JSON.parse(xhr.responseText));
        } else {
            console.log('Ошибка загрузки перевода: ' + lang);
            // Пробуем загрузить английский, если не получилось
            if (lang !== 'en') {
                loadTranslations('en', callback);
            } else {
                callback({});
            }
        }
    };
    xhr.send();
}

function updateText(translations) {
    let elements = document.querySelectorAll('[data-lang-key]');

    for (let i = 0; i < elements.length; i++) {
        let element = elements[i];
        let key = element.getAttribute('data-lang-key');
        let text = translations[key];

        if (text) {
            if (key.indexOf('<br>') >= 0) {
                element.innerHTML = text;
            } else {
                element.textContent = text;
            }
        }
    }

    let priceElement = document.querySelector('[data-lang-key="Just {{price}} per year"]');
    if (priceElement && translations['Just {{price}} per year']) {
        let price = '$39.99';
        priceElement.textContent = translations['Just {{price}} per year'].replace('{{price}}', price);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    let lang = getLanguage();
    loadTranslations(lang, function(translations) {
        updateText(translations);
        document.body.classList.add('lang-' + lang);
    });
});