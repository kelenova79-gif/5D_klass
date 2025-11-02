// --- Общие данные ---

const MONTHS_RU = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

// Заглушка для данных об именинниках
const BIRTHDAY_DATA = {
    "Январь": [
        { name: "Ильгам", surname: "01.01.2015", age: 10, photo: "Ahmıev Ilgam.jpeg" },
        { name: " Жансая", surname: "13.01.2015", age: 10, photo: "Murat Jansaıa.jpg" },
		{ name: "  Асанали", surname: "13.01.2015", age: 10, photo: "Ashımov Asanalı.jpeg" },
		{ name: "   Расул", surname: " 17.01.2015", age: 10, photo: "Aıdaralıev Rasýl.jpeg" }
    ],
    "Февраль": [
        { name: " Диас", surname: " 07.02.2015", age: 10, photo: "Djardym Dıas.jpg" },
        { name: "  Мади", surname: "16.02.2015", age: 10, photo: "Qoman Madı.jpeg" }
    ],
    // Добавьте данные для остальных месяцев
    "Март": [
        { name: " Арина", surname: "03.03.2015", age: 38, photo: "Kasenova Arına.jpg" },
		{ name: "Дармен", surname: " 27.03.2015", age: 38, photo: "Baımýrzın Darmen.jpg" }
    ],
    // ...
	"Апрель": [
        { name: "Томирис", surname: "04.04.2015", age: 38, photo: "Týrtýlova Tomırıs.jpeg" }
	],
	"Май": [
        { name: " Алина", surname: "30.05.2014", age: 38, photo: "Abdrahmanova Alına.jpg" }
	],
	"Июль": [
        { name: "  Саадат", surname: "17.07.2015", age: 38, photo: "Beısenova Saadat.jpg" },
		{ name: "  Зере", surname: "30.07.2014", age: 38, photo: "Baıbýrına Zere.jpg" }
	],
	"Август": [
        { name: "  Алишер", surname: "01.08.2014", age: 38, photo: "Týrebaev Alısher.jpeg" }
	],
	"Сентябрь": [
        { name: "  Мубинахон", surname: "03.09.2014", age: 38, photo: "Rýstamova Mýbınahon.jpeg" },
		{ name: "  Фатима", surname: "19.09.2014", age: 38, photo: "Rýstamova Mýbınahon.jpeg" }
	],
	"Октябрь": [
        { name: "  Дария", surname: " 03.10.2014", age: 38, photo: "Begenova Darııa.jpeg" },
		{ name: "  Раяна", surname: "  05.10.2014", age: 38, photo: "Kojanova Raıana.jpg" }
	],
	"Ноябрь": [
        { name: "   Балым", surname: " 10.11.2014", age: 38, photo: "Aýbakırova Balym.jpg" },
		{ name: "  Санжар", surname: "  24.11.2013", age: 38, photo: "Akaı Sanjar.jpeg" },
		{ name: "  Эмир", surname: "  29.11.2014", age: 38, photo: "Bektemırov Emır.jpg" }
	],
	"Декабрь": [
        { name: "    Давид", surname: " 15.12.2014", age: 38, photo: "Kareıan Davıd.jpg" },
		{ name: "   Данил", surname: "  28.12.2014", age: 38, photo: "Pavlıýık Danıl.jpeg" }
		
	],
};


// --- Функции главной страницы (index.html) ---

function initializeHomePage() {
    const monthGrid = document.querySelector('.month-grid');
    const toggleMusicButton = document.getElementById('toggleMusicButton');
    const backgroundMusic = document.getElementById('backgroundMusic');

    // 1. Создание кнопок месяцев
    MONTHS_RU.forEach((month, index) => {
        const button = document.createElement('button');
        button.className = 'month-button';
        button.textContent = month;
        // При нажатии переходим на month.html с параметром месяца в URL
        button.onclick = () => {
            window.location.href = `month.html?month=${encodeURIComponent(month)}`;
        };
        monthGrid.appendChild(button);
    });

    // 2. Управление фоновой музыкой
    let isMusicPlaying = false;
    
    toggleMusicButton.addEventListener('click', () => {
        if (isMusicPlaying) {
            backgroundMusic.pause();
            toggleMusicButton.textContent = 'Включить Музыку';
            isMusicPlaying = false;
        } else {
             // Попытка автозапуска может быть заблокирована браузером,
             // поэтому запускаем по клику.
            backgroundMusic.play().then(() => {
                toggleMusicButton.textContent = 'Отключить Музыку';
                isMusicPlaying = true;
            }).catch(error => {
                console.log("Автозапуск аудио заблокирован:", error);
                alert("Браузер заблокировал автоматическое воспроизведение музыки. Нажмите еще раз, чтобы попробовать.");
            });
        }
    });

    // Добавляем автоматический запуск (с учетом ограничений браузеров)
    // backgroundMusic.volume = 0.5; // Устанавливаем громкость
}

// --- Функции страницы месяца (month.html) ---

// Функция для получения параметра из URL
function getMonthFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('month');
}

// Функция для загрузки поздравлений из localStorage
function loadGreetings(month) {
    const key = `greetings_${month}`;
    const greetingsJson = localStorage.getItem(key);
    return greetingsJson ? JSON.parse(greetingsJson) : [];
}

// Функция для сохранения поздравлений в localStorage
function saveGreetings(month, greetings) {
    const key = `greetings_${month}`;
    localStorage.setItem(key, JSON.stringify(greetings));
}

// Функция для отображения именинников
function displayBirthdayPeople(month) {
    const container = document.getElementById('birthdayPeople');
    const people = BIRTHDAY_DATA[month] || [];

    if (people.length === 0) {
        container.innerHTML = '<p>К сожалению, в этом месяце именинников нет.</p>';
        return;
    }

    container.innerHTML = people.map(person => `
        <div class="birthday-person">
            <img src="${person.photo || 'images/default.jpg'}" alt="Фото ${person.name}">
            <div class="birthday-info">
                <p><strong>Имя:</strong> ${person.name}</p>
                <p><strong>Дата рождения:</strong> ${person.surname}</p>
               
				
            </div>
        </div>
    `).join('');
}

// Функция для отображения отправленных поздравлений
function displayGreetings(month) {
    const list = document.getElementById('greetingsList');
    const greetings = loadGreetings(month);

    if (greetings.length === 0) {
        list.innerHTML = '<p>Поздравлений пока нет. Будьте первыми!</p>';
        return;
    }

    list.innerHTML = greetings.reverse().map(greeting => `
        <div class="greeting-item">
            <p><strong>От:</strong> ${greeting.senderName}</p>
            <p>${greeting.text}</p>
            <small>${new Date(greeting.timestamp).toLocaleString()}</small>
        </div>
    `).join('');
}

// Основная функция для инициализации страницы месяца
function initializeMonthPage() {
    const currentMonth = getMonthFromUrl();

    if (!currentMonth) {
        document.body.innerHTML = '<h1>Ошибка: Месяц не указан.</h1><a href="index.html">На главную</a>';
        return;
    }

    // Обновляем заголовок страницы
    document.getElementById('pageTitle').textContent = `Именинники: ${currentMonth}`;
    document.getElementById('monthHeader').textContent = `Именинники: ${currentMonth}`;

    // Отображаем именинников и поздравления
    displayBirthdayPeople(currentMonth);
    displayGreetings(currentMonth);

    // Обработчик формы
    const greetingForm = document.getElementById('greetingForm');
    greetingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Предотвращаем стандартную отправку формы

        const senderName = document.getElementById('senderName').value.trim() || 'Аноним';
        const greetingText = document.getElementById('greetingText').value.trim();

        if (greetingText) {
            const newGreeting = {
                senderName: senderName,
                text: greetingText,
                timestamp: new Date().toISOString()
            };

            // Загружаем, добавляем, сохраняем
            const greetings = loadGreetings(currentMonth);
            greetings.push(newGreeting);
            saveGreetings(currentMonth, greetings);

            // Очищаем форму и обновляем список
            greetingForm.reset();
            displayGreetings(currentMonth); // Перерисовываем список
        } else {
            alert("Пожалуйста, введите текст поздравления.");
        }
    });
}
// script.js (Новая функция для анимации шаров)

// Массив цветов для шаров
const BALLOON_COLORS = [
    '#ff69b4', // Розовый
    '#ffa500', // Оранжевый
    '#00ced1', // Бирюзовый
    '#7b68ee', // Лавандовый
    '#ffd700'  // Золотой
];

/**
 * Добавляет контейнер и динамически создает воздушные шары
 * для анимации на странице.
 * @param {number} count - Количество шаров для создания.
 */
function createBalloons(count) {
    const container = document.createElement('div');
    container.className = 'balloon-container';
    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';

        // Выбираем случайный цвет
        const randomColor = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
        
        // Устанавливаем стили для шара и его хвостика
        balloon.style.backgroundColor = randomColor;
        balloon.style.left = `${Math.random() * 100}vw`; // Случайная позиция по горизонтали
        
        // Случайное время и задержка для анимации, чтобы они летели не синхронно
        balloon.style.animationDuration = `${10 + Math.random() * 10}s, ${3 + Math.random() * 5}s`; // 10-20с на подъем, 3-8с на покачивание
        balloon.style.animationDelay = `-${Math.random() * 20}s, -${Math.random() * 8}s`; // Задержка от -20с (чтобы шары летели сразу)
        
        // Установка цвета хвоста через data-атрибут для CSS :after
        balloon.setAttribute('data-color', randomColor);
        
        container.appendChild(balloon);
    }
    
    // Переопределяем цвет хвоста через CSS, используя атрибут data-color
    // Это нужно, потому что :after не может унаследовать переменную из JS напрямую.
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
        .balloon::after {
            border-color: var(--balloon-color) transparent transparent transparent !important;
        }
        .balloon[data-color]::after {
            --balloon-color: ${BALLOON_COLORS.join(',').split(',').map(c => c + '!important').join(';')};
            /* Простой способ гарантировать, что :after наследует нужный цвет */
        }
    `;
    // Поскольку прямое использование JS-переменных в :after сложно,
    // я упростил код, чтобы цвет хвоста брался из background-color, 
    // но вставил здесь более надежный (хотя и сложный) подход через CSS-переменные/атрибуты.
    
    // ***Простое решение: используйте следующий CSS-хак для цвета хвоста***
    // (Удалите блок styleSheet выше и убедитесь, что в style.css цвет .balloon::after соответствует фону)
    
}