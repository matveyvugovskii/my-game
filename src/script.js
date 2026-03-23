// --- Дані для сайту ---

// Список вчених для 10-ї гри
let scientists = [
    { name: "Albert", surname: "Einstein", born: 1879, dead: 1955, id: 1 },
    { name: "Isaac", surname: "Newton", born: 1643, dead: 1727, id: 2 },
    { name: "Galileo", surname: "Galilei", born: 1564, dead: 1642, id: 3 },
    { name: "Marie", surname: "Curie", born: 1867, dead: 1934, id: 4 },
    { name: "Johannes", surname: "Kepler", born: 1571, dead: 1630, id: 5 },
    { name: "Nicolaus", surname: "Copernicus", born: 1473, dead: 1543, id: 6 },
    { name: "Max", surname: "Planck", born: 1858, dead: 1947, id: 7 },
    { name: "Katherine", surname: "Blodgett", born: 1898, dead: 1979, id: 8 },
    { name: "Ada", surname: "Lovelace", born: 1815, dead: 1852, id: 9 },
    { name: "Sarah E.", surname: "Goode", born: 1855, dead: 1905, id: 10 },
    { name: "Lise", surname: "Meitner", born: 1878, dead: 1968, id: 11 },
    { name: "Hanna", surname: "Hammarström", born: 1829, dead: 1909, id: 12 }
];

// Команда для слайдера
let team = [
    { name: 'Олексій', role: 'Програміст', img: 'images/desiner.jpg' },
    { name: 'Марина', role: 'Дизайнер', img: 'images/img5.jpeg' },
    { name: 'Іван', role: 'Менеджер', img: 'images/img6.jpeg' }
];

// --- Змінні стану ---
let isDark = false;
let slideIndex = 0;

// --- Коли сторінка завантажилась ---
document.addEventListener('DOMContentLoaded', function() {
    // Ініціалізація іконок
    if (window.lucide) {
        window.lucide.createIcons();
    }
    
    setupTheme();
    setupWelcome();
    updateSlider();
    setupGames();
    setupTeamManager();
    renderScientists([]); // Порожні квадрати при старті
    setupScientistButtons();
});

// 1. Функція для зміни теми
function setupTheme() {
    const btn = document.getElementById('themeBtn');
    if (!btn) return;
    btn.onclick = function() {
        isDark = !isDark;
        if (isDark) {
            document.body.className = 'dark';
            btn.innerHTML = '☀️ Світла';
        } else {
            document.body.className = 'light';
            btn.innerHTML = '🌙 Темна';
        }
    };
}

// 2. Вітальне вікно
function setupWelcome() {
    const welcomeModal = document.getElementById('welcomeModal');
    const thanksModal = document.getElementById('thanksModal');
    const saveBtn = document.getElementById('saveNameBtn');
    const subscribeBtn = document.getElementById('subscribeBtn');
    const input = document.getElementById('nameInp');
    const display = document.getElementById('userNameDisplay');
    const closeBtns = document.querySelectorAll('.modal-close-btn');

    // Показуємо вітальне вікно при завантаженні
    if (welcomeModal) {
        welcomeModal.classList.remove('hidden');
    }

    if (saveBtn) {
        saveBtn.onclick = function() {
            let name = input.value;
            if (name != "") {
                welcomeModal.classList.add('hidden');
                display.innerText = "Привіт, " + name + "!";
                
                // Показуємо друге вікно через невелику затримку
                setTimeout(() => {
                    thanksModal.classList.remove('hidden');
                }, 500);
            }
        };
    }

    if (subscribeBtn) {
        subscribeBtn.onclick = function() {
            thanksModal.classList.remove('hidden');
        };
    }

    closeBtns.forEach(btn => {
        btn.onclick = function() {
            welcomeModal.classList.add('hidden');
            thanksModal.classList.add('hidden');
        };
    });
}

// 3. Фільтрація ігор
function filterGames(category) {
    const cards = document.querySelectorAll('.game-card');
    cards.forEach(card => {
        if (category == 'all' || card.getAttribute('data-cat') == category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// --- Логіка ігор ---

function setupGames() {
    // Високосний рік
    const yearBtn = document.getElementById('yearBtn');
    if (yearBtn) {
        yearBtn.onclick = function() {
            let y = document.getElementById('yearInp').value;
            let out = document.getElementById('yearOut');
            if (!y) return;
            if ((y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)) {
                out.innerText = "Ви народилися у високосний рік!";
                out.className = "result-text text-success";
            } else {
                out.innerText = "Ви народилися у звичайний рік.";
                out.className = "result-text text-error";
            }
        };
    }

    // Вгадай число
    let secret = Math.floor(Math.random() * 10) + 1;
    const guessBtn = document.getElementById('guessBtn');
    if (guessBtn) {
        guessBtn.onclick = function() {
            let val = document.getElementById('guessInp').value;
            let out = document.getElementById('guessOut');
            if (!val) return;
            if (val == secret) {
                out.innerText = "Вітаю, ви вгадали число! (" + secret + ")";
                out.className = "result-text text-success";
                secret = Math.floor(Math.random() * 10) + 1; // нове число
            } else {
                out.innerText = "Жаль, ви не вгадали число. Було " + secret + ".";
                out.className = "result-text text-error";
                secret = Math.floor(Math.random() * 10) + 1;
            }
        };
    }

    // Час
    const timeBtn = document.getElementById('timeBtn');
    if (timeBtn) {
        timeBtn.onclick = function() {
            let s = Number(document.getElementById('timeInp').value);
            if (isNaN(s)) return;
            
            let days = Math.floor(s / (24 * 3600));
            s %= (24 * 3600);
            let hours = Math.floor(s / 3600);
            s %= 3600;
            let minutes = Math.floor(s / 60);
            let seconds = s % 60;

            const pad = (n) => n.toString().padStart(2, '0');
            document.getElementById('timeOut').innerText = `${days} дн. ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
        };
    }

    // Макс число
    const maxBtn = document.getElementById('maxBtn');
    if (maxBtn) {
        maxBtn.onclick = function() {
            let inps = document.querySelectorAll('.max-inp');
            let max = -Infinity;
            inps.forEach(i => {
                if (Number(i.value) > max) max = Number(i.value);
            });
            document.getElementById('maxOut').innerText = "Максимум: " + max;
        };
    }

    // Футбол
    const field = document.getElementById('fbField');
    const ball = document.getElementById('ball');
    if (field && ball) {
        field.onclick = function(e) {
            let rect = field.getBoundingClientRect();
            let x = e.clientX - rect.left - 15;
            let y = e.clientY - rect.top - 15;
            ball.style.left = x + "px";
            ball.style.top = y + "px";
        };
    }

    // Динозаврик
    setupDino();
}

// Камінь Ножиці Папір
function playRPS(user) {
    const options = ['Камінь', 'Ножиці', 'Папір'];
    const comp = options[Math.floor(Math.random() * 3)];
    let res = "";
    const out = document.getElementById('rpsOut');
    const compOut = document.getElementById('compChoice');
    
    if (user == comp) {
        res = "Нічия!";
        out.className = "result-text";
    } else if ((user == 'Камінь' && comp == 'Ножиці') || (user == 'Ножиці' && comp == 'Папір') || (user == 'Папір' && comp == 'Камінь')) {
        res = "Ви виграли раунд!";
        out.className = "result-text text-success";
    } else {
        res = "Комп'ютер виграв!";
        out.className = "result-text text-error";
    }
    
    if (out) out.innerText = res;
    if (compOut) {
        compOut.innerText = "Варіант комп'ютера: " + comp;
        compOut.style.display = "inline-block";
    }
}

// Калькулятор
let currentOp = null;

function calc(op) {
    const out = document.getElementById('calcOut');
    const btns = document.querySelectorAll('.calc-op-btn');
    
    if (op === '=') {
        if (!currentOp) return;
        let a = Number(document.getElementById('num1').value);
        let b = Number(document.getElementById('num2').value);
        let res = 0;
        
        if (currentOp == '+') res = a + b;
        if (currentOp == '-') res = a - b;
        if (currentOp == '*') res = a * b;
        if (currentOp == '/') res = b != 0 ? a / b : "Помилка";
        
        if (out) {
            out.innerText = res;
            out.style.fontStyle = 'normal';
            out.style.color = isDark ? '#f4f4f5' : '#3f3f46';
        }
        
        // Скидаємо активну кнопку
        btns.forEach(b => b.classList.remove('active'));
        currentOp = null;
    } else {
        currentOp = op;
        btns.forEach(btn => {
            if (btn.innerText === op) btn.classList.add('active');
            else btn.classList.remove('active');
        });
    }
}

// Динозаврик логіка
function setupDino() {
    const dino = document.getElementById('dino');
    const cactus = document.getElementById('cactus');
    const area = document.getElementById('dinoGame');
    const scoreText = document.getElementById('dinoScore');
    const startBtn = document.getElementById('dinoStart');
    
    if (!dino || !cactus || !area || !scoreText || !startBtn) return;

    let score = 0;
    let isJumping = false;
    let gameRunning = false;
    let checkInterval;

    area.onclick = jump;
    window.onkeydown = function(e) {
        if (e.code === 'Space') jump();
    };

    function jump() {
        if (!isJumping && gameRunning) {
            isJumping = true;
            dino.classList.add('animate-jump');
            setTimeout(() => {
                dino.classList.remove('animate-jump');
                isJumping = false;
            }, 500);
        }
    }

    startBtn.onclick = function() {
        score = 0;
        gameRunning = true;
        cactus.classList.add('cactus-move');
        startBtn.innerText = "Гра йде...";
        startBtn.disabled = true;
        
        clearInterval(checkInterval);
        checkInterval = setInterval(() => {
            score++;
            scoreText.innerText = "Рахунок: " + score;
            
            // Перевірка зіткнення
            let dinoRect = dino.getBoundingClientRect();
            let cactusRect = cactus.getBoundingClientRect();
            
            // Спрощена перевірка зіткнення
            if (
                cactusRect.left < dinoRect.right && 
                cactusRect.right > dinoRect.left && 
                dinoRect.bottom > cactusRect.top
            ) {
                gameRunning = false;
                cactus.classList.remove('cactus-move');
                clearInterval(checkInterval);
                alert("Ой! Ти програв. Рахунок: " + score);
                scoreText.innerText = "Рахунок: " + score;
                startBtn.innerText = "Спробувати ще";
                startBtn.disabled = false;
            }
        }, 50);
    };
}

// --- Слайдер ---
function updateSlider() {
    if (team.length === 0) {
        document.getElementById('slideImg').src = 'https://via.placeholder.com/200?text=No+Data';
        document.getElementById('slideName').innerText = 'Немає учасників';
        document.getElementById('slideRole').innerText = '-';
        return;
    }
    const slideImg = document.getElementById('slideImg');
    slideImg.src = team[slideIndex].img;
    slideImg.onerror = function() {
        this.src = `https://via.placeholder.com/200?text=${team[slideIndex].name}`;
        this.onerror = null; // Prevent infinite loop
    };
    document.getElementById('slideName').innerText = team[slideIndex].name;
    document.getElementById('slideRole').innerText = team[slideIndex].role;
}

document.getElementById('nextSlide').onclick = function() {
    if (team.length === 0) return;
    slideIndex++;
    if (slideIndex >= team.length) slideIndex = 0;
    updateSlider();
};
document.getElementById('prevSlide').onclick = function() {
    if (team.length === 0) return;
    slideIndex--;
    if (slideIndex < 0) slideIndex = team.length - 1;
    updateSlider();
};

// --- Керування командою ---
function setupTeamManager() {
    const fileInp = document.getElementById('teamFileInp');
    const imgBox = document.getElementById('slideImgBox');

    // Зміна фото
    imgBox.onclick = () => {
        if (team.length === 0) return;
        fileInp.click();
    };

    fileInp.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                team[slideIndex].img = event.target.result;
                updateSlider();
            };
            reader.readAsDataURL(file);
        }
    };
}

// --- Вчені ---
function renderScientists(data = []) {
    const grid = document.getElementById('scientistsGrid');
    grid.innerHTML = '';
    
    // Якщо даних немає, показуємо 12 порожніх квадратів (як на макеті)
    if (data.length === 0) {
        for (let i = 0; i < 12; i++) {
            const card = document.createElement('div');
            card.className = 'sci-card empty-card';
            grid.appendChild(card);
        }
    } else {
        data.forEach(s => {
            const card = document.createElement('div');
            card.className = 'sci-card filled-card';
            card.innerHTML = `
                <div class="sci-card-name">${s.name} ${s.surname}</div>
                <div style="font-size: 10px; color: #71717a; margin-top: 5px;">${s.born} - ${s.dead}</div>
            `;
            grid.appendChild(card);
        });
    }
}

function showOutput(data) {
    const out = document.getElementById('sciOut');
    out.style.display = 'block';
    
    if (Array.isArray(data)) {
        if (data.length === 0) {
            out.innerText = 'Нічого не знайдено';
        } else if (typeof data[0] === 'object') {
            out.innerText = data.map(s => `${s.name} ${s.surname} (${s.born}-${s.dead})`).join('\n');
        } else {
            out.innerText = data.join(', ');
        }
    } else {
        out.innerText = data;
    }
}

function setupScientistButtons() {
    // 1. Вчені які народилися в 19 ст.
    document.getElementById('btn19th').onclick = () => {
        const res = scientists.filter(s => s.born >= 1800 && s.born < 1900);
        renderScientists(res);
        showOutput(res);
    };

    // 2. Знайти рік народження Albert Einstein
    document.getElementById('btnEinstein').onclick = () => {
        const s = scientists.find(s => s.surname === "Einstein");
        renderScientists([s]);
        showOutput(`Albert Einstein народився у ${s.born} році`);
    };

    // 3. Відсортувати вчених за алфавітом
    document.getElementById('btnAlphabet').onclick = () => {
        const res = [...scientists].sort((a, b) => a.surname.localeCompare(b.surname));
        renderScientists(res);
        showOutput(res);
    };

    // 4. Знайти вчених, прізвища яких починаються на літеру "C"
    document.getElementById('btnLetterC').onclick = () => {
        const res = scientists.filter(s => s.surname.startsWith('C'));
        renderScientists(res);
        showOutput(res);
    };

    // 5. Відсортувати вчених за кількістю прожитих років
    document.getElementById('btnYearsLived').onclick = () => {
        const res = [...scientists].sort((a, b) => (b.dead - b.born) - (a.dead - a.born));
        const fullData = res.map(s => scientists.find(orig => orig.id === s.id));
        renderScientists(fullData);
        showOutput(res.map(s => `${s.surname}: ${s.dead - s.born} років`));
    };

    // 6. Видалити всіх вчених, ім'я яких починається на "A"
    document.getElementById('btnDeleteA').onclick = () => {
        scientists = scientists.filter(s => !s.name.startsWith('A'));
        renderScientists(scientists);
        showOutput('Вчених на літеру "A" видалено');
    };

    // 7. Знайти вченого, який народився найпізніше
    document.getElementById('btnLatestBorn').onclick = () => {
        const s = scientists.reduce((prev, curr) => prev.born > curr.born ? prev : curr);
        renderScientists([s]);
        showOutput(`Найпізніше народився: ${s.name} ${s.surname} (${s.born} рік)`);
    };

    // 8. Знайти вченого, який прожив найдовше і найменше
    document.getElementById('btnLongestShortest').onclick = () => {
        const longest = scientists.reduce((prev, curr) => (prev.dead - prev.born) > (curr.dead - curr.born) ? prev : curr);
        const shortest = scientists.reduce((prev, curr) => (prev.dead - prev.born) < (curr.dead - curr.born) ? prev : curr);
        renderScientists([longest, shortest]);
        showOutput(`Найдовше прожив: ${longest.surname} (${longest.dead - longest.born} р.)\nНайменше прожив: ${shortest.surname} (${shortest.dead - shortest.born} р.)`);
    };

    // 9. Знайти вчених, в яких співпадають перші літери імені і прізвища
    document.getElementById('btnMatchingLetters').onclick = () => {
        const res = scientists.filter(s => s.name[0] === s.surname[0]);
        renderScientists(res);
        showOutput(res);
    };
}
