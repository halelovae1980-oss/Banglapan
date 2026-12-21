
// =====================================
// FLAG QUIZ - GAME SYSTEM
// =====================================


// ===== 1. БАЗА СТРАН =====

// Формат: название | код флага | регион | сложность
// Сложность: easy, medium, hard

const countries = [

    // ===== ЕВРАЗИЯ =====
    ["Казахстан","kz","eurasia","easy"],
    ["Россия","ru","eurasia","easy"],
    ["Япония","jp","eurasia","easy"],
    ["Китай","cn","eurasia","easy"],
    ["Индия","in","eurasia","easy"],
    ["Германия","de","eurasia","easy"],
    ["Франция","fr","eurasia","easy"],
    ["Италия","it","eurasia","easy"],
    ["Испания","es","eurasia","easy"],
    ["Великобритания","gb","eurasia","easy"],
    ["Турция","tr","eurasia","easy"],
    ["Южная Корея","kr","eurasia","easy"],
    ["Украина","ua","eurasia","medium"],
    ["Польша","pl","eurasia","medium"],
    ["Швеция","se","eurasia","medium"],
    ["Норвегия","no","eurasia","medium"],
    ["Финляндия","fi","eurasia","medium"],
    ["Греция","gr","eurasia","medium"],
    ["Португалия","pt","eurasia","medium"],
    ["Нидерланды","nl","eurasia","medium"],
    ["Швейцария","ch","eurasia","medium"],
    ["Австрия","at","eurasia","medium"],
    ["Бельгия","be","eurasia","medium"],
    ["Монголия","mn","eurasia","medium"],
    ["Непал","np","eurasia","hard"],
    ["Бутан","bt","eurasia","hard"],
    ["Кыргызстан","kg","eurasia","medium"],
    ["Таджикистан","tj","eurasia","hard"],
    ["Туркменистан","tm","eurasia","hard"],
    ["Азербайджан","az","eurasia","medium"],
    ["Армения","am","eurasia","medium"],
    ["Грузия","ge","eurasia","medium"],
    ["Бангладеш","bd","eurasia","hard"],
    ["Лаос","la","eurasia","hard"],
    ["Камбоджа","kh","eurasia","hard"],
    ["Мьянма","mm","eurasia","hard"],
    ["Иордания","jo","eurasia","hard"],
    ["Ливан","lb","eurasia","hard"],
    ["Катар","qa","eurasia","medium"],
    ["ОАЭ","ae","eurasia","medium"],
    ["Саудовская Аравия","sa","eurasia","easy"],
    ["Иран","ir","eurasia","medium"],
    ["Ирак","iq","eurasia","hard"],
    ["Израиль","il","eurasia","medium"],
    ["Индонезия","id","eurasia","easy"],
    ["Таиланд","th","eurasia","easy"],
    ["Вьетнам","vn","eurasia","medium"],
    ["Малайзия","my","eurasia","medium"],
    ["Сингапур","sg","eurasia","medium"],
    ["Пакистан","pk","eurasia","medium"],

    // ===== СЕВЕРНАЯ АМЕРИКА =====
    ["США","us","north-america","easy"],
    ["Канада","ca","north-america","easy"],
    ["Мексика","mx","north-america","easy"],
    ["Куба","cu","north-america","medium"],
    ["Ямайка","jm","north-america","medium"],
    ["Гаити","ht","north-america","hard"],
    ["Доминиканская Республика","do","north-america","medium"],
    ["Багамы","bs","north-america","hard"],
    ["Барбадос","bb","north-america","hard"],
    ["Белиз","bz","north-america","hard"],
    ["Гватемала","gt","north-america","medium"],
    ["Гондурас","hn","north-america","hard"],
    ["Сальвадор","sv","north-america","hard"],
    ["Никарагуа","ni","north-america","hard"],
    ["Коста-Рика","cr","north-america","medium"],
    ["Панама","pa","north-america","medium"],
    ["Тринидад и Тобаго","tt","north-america","hard"],
    ["Гренада","gd","north-america","hard"],
    ["Доминика","dm","north-america","hard"],
    ["Сент-Люсия","lc","north-america","hard"],
    ["Антигуа и Барбуда","ag","north-america","hard"],
    ["Сент-Китс и Невис","kn","north-america","hard"],
    ["Сент-Винсент и Гренадины","vc","north-america","hard"],

    // ===== ЮЖНАЯ АМЕРИКА =====
    ["Бразилия","br","south-america","easy"],
    ["Аргентина","ar","south-america","easy"],
    ["Чили","cl","south-america","easy"],
    ["Перу","pe","south-america","medium"],
    ["Колумбия","co","south-america","medium"],
    ["Венесуэла","ve","south-america","medium"],
    ["Эквадор","ec","south-america","medium"],
    ["Боливия","bo","south-america","hard"],
    ["Парагвай","py","south-america","hard"],
    ["Уругвай","uy","south-america","medium"],
    ["Гайана","gy","south-america","hard"],
    ["Суринам","sr","south-america","hard"],

    // ===== ОКЕАНИЯ =====
    ["Австралия","au","oceania","easy"],
    ["Новая Зеландия","nz","oceania","easy"],
    ["Фиджи","fj","oceania","medium"],
    ["Папуа — Новая Гвинея","pg","oceania","medium"],
    ["Самоа","ws","oceania","hard"],
    ["Тонга","to","oceania","hard"],
    ["Вануату","vu","oceania","hard"],
    ["Кирибати","ki","oceania","hard"],
    ["Тувалу","tv","oceania","hard"],
    ["Науру","nr","oceania","hard"],
    ["Палау","pw","oceania","hard"],
    ["Маршалловы Острова","mh","oceania","hard"],
    ["Микронезия","fm","oceania","hard"],
    ["Соломоновы Острова","sb","oceania","hard"],

    // ===== АФРИКА =====
    ["Египет","eg","africa","easy"],
    ["ЮАР","za","africa","easy"],
    ["Марокко","ma","africa","easy"],
    ["Нигерия","ng","africa","easy"],
    ["Кения","ke","africa","medium"],
    ["Эфиопия","et","africa","medium"],
    ["Гана","gh","africa","medium"],
    ["Алжир","dz","africa","medium"],
    ["Тунис","tn","africa","medium"],
    ["Ливия","ly","africa","medium"],
    ["Сенегал","sn","africa","medium"],
    ["Камерун","cm","africa","medium"],
    ["Ангола","ao","africa","medium"],
    ["Мозамбик","mz","africa","medium"],
    ["Замбия","zm","africa","medium"],
    ["Зимбабве","zw","africa","hard"],
    ["Ботсвана","bw","africa","hard"],
    ["Намибия","na","africa","hard"],
    ["Мадагаскар","mg","africa","medium"],
    ["Маврикий","mu","africa","hard"],
    ["Сейшелы","sc","africa","hard"],
    ["Гамбия","gm","africa","hard"],
    ["Мали","ml","africa","hard"],
    ["Нигер","ne","africa","hard"],
    ["Чад","td","africa","hard"],
    ["Уганда","ug","africa","medium"],
    ["Танзания","tz","africa","medium"],
    ["Руанда","rw","africa","hard"],
    ["Бурунди","bi","africa","hard"],
    ["Демократическая Республика Конго","cd","africa","hard"],
    ["Кот-д'Ивуар","ci","africa","medium"],
    ["Буркина-Фасо","bf","africa","hard"],
    ["Гвинея","gn","africa","hard"],
    ["Габон","ga","africa","hard"],
    ["Эритрея","er","africa","hard"],
    ["Джибути","dj","africa","hard"],
    ["Сомали","so","africa","medium"],
    ["Малави","mw","africa","hard"],
    ["Эсватини","sz","africa","hard"],
    ["Лесото","ls","africa","hard"],
    ["Коморы","km","africa","hard"]
].map(([name, code, region, difficulty]) => ({
    name,
    code,
    region,
    difficulty
}));


// ===== 2. НАСТРОЙКИ ИГРЫ =====

const TOTAL_QUESTIONS = 25;

let selectedRegion = "eurasia";
let selectedDifficulty = "easy";

let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;


// ===== 3. HTML-ЭЛЕМЕНТЫ =====

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionTitle = document.getElementById("question");

const flag = document.getElementById("flag");
const flagContainer = document.getElementById("flag-container");

const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");

const finalScore = document.getElementById("final-score");

const questionCountDisplay = document.getElementById("question-count");
const settingsInfo = document.getElementById("settings-info");


// ===== 4. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function getFlagUrl(country) {
    return `https://flagcdn.com/w320/${country.code}.png`;
}


// ===== 5. ФИЛЬТРАЦИЯ СТРАН =====

function getAvailableCountries() {

    let available = countries.filter(country => {

        const regionMatches =
            selectedRegion === "mixed" ||
            country.region === selectedRegion;

        const difficultyMatches =
            selectedDifficulty === "mixed" ||
            country.difficulty === selectedDifficulty;

        return regionMatches && difficultyMatches;
    });

    return available;
}


// ===== 6. ОБНОВЛЕНИЕ НАСТРОЕК =====

function updateSettings() {

    const available = getAvailableCountries();

    const amount = Math.min(
        TOTAL_QUESTIONS,
        available.length
    );

    questionCountDisplay.textContent = amount;

    if (available.length < TOTAL_QUESTIONS) {
        settingsInfo.textContent =
            `Доступно стран: ${available.length}. Все они будут использованы без повторений.`;
    } else {
        settingsInfo.textContent =
            "Вопросы и страны будут выбраны случайно.";
    }

    startBtn.disabled = amount < 4;

    if (amount < 4) {
        settingsInfo.textContent =
            "Недостаточно стран для игры. Выбери другую сложность или регион.";
    }
}


// ===== 7. ВЫБОР РЕГИОНА =====

document.querySelectorAll("[data-region]").forEach(button => {

    button.addEventListener("click", () => {

        selectedRegion = button.dataset.region;

        document.querySelectorAll("[data-region]").forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        updateSettings();
    });
});


// ===== 8. ВЫБОР СЛОЖНОСТИ =====

document.querySelectorAll("[data-difficulty]").forEach(button => {

    button.addEventListener("click", () => {

        selectedDifficulty = button.dataset.difficulty;

        document.querySelectorAll("[data-difficulty]").forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        updateSettings();
    });
});


// ===== 9. НАЧАЛО ИГРЫ =====

function startGame() {

    const available = getAvailableCountries();

    if (available.length < 4) return;

    questions = shuffle(available)
        .slice(0, TOTAL_QUESTIONS)
        .map(country => ({
            country,
            reverse: Math.random() < 0.5
        }));

    currentQuestion = 0;
    score = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}


// ===== 10. ПОКАЗ ВОПРОСА =====

function showQuestion() {

    answered = false;

    const current = questions[currentQuestion];
    const correct = current.country;

    const total = questions.length;

    questionNumber.textContent =
        `Вопрос ${currentQuestion + 1} / ${total}`;

    scoreDisplay.textContent = `Счёт: ${score}`;

    progress.style.width =
        `${(currentQuestion / total) * 100}%`;

    feedback.textContent = "";

    nextBtn.classList.add("hidden");
    nextBtn.textContent = "Следующий вопрос";

    answersContainer.innerHTML = "";

    if (!current.reverse) {

        questionTitle.textContent = "Какая это страна?";

        flagContainer.classList.remove("hidden");

        flag.src = getFlagUrl(correct);
        flag.alt = "Флаг страны";

    } else {

        questionTitle.textContent =
            `Найди флаг страны: ${correct.name}`;

        flagContainer.classList.add("hidden");
    }

    const wrongAnswers = shuffle(
    getAvailableCountries().filter(country =>
        country.code !== correct.code
    )
).slice(0, 3);

    const options = shuffle([
        correct,
        ...wrongAnswers
    ]);

    options.forEach(country => {

        const button = document.createElement("button");

        button.classList.add("answer-btn");
        button.dataset.code = country.code;

        if (current.reverse) {

            const image = document.createElement("img");

            image.src = getFlagUrl(country);
            image.alt = `Флаг: ${country.name}`;
            image.classList.add("answer-flag");

            button.appendChild(image);

        } else {

            button.textContent = country.name;
        }

        button.addEventListener("click", () => {
            checkAnswer(country, correct, button);
        });

        answersContainer.appendChild(button);
    });
}


// ===== 11. ПРОВЕРКА ОТВЕТА =====

function checkAnswer(selected, correct, selectedButton) {

    if (answered) return;

    answered = true;

    const buttons = answersContainer.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selected.code === correct.code) {

        score++;

        selectedButton.classList.add("correct");

        feedback.textContent = "Правильно! 🎉";
        feedback.style.color = "#16834d";

    } else {

        selectedButton.classList.add("wrong");

        feedback.textContent =
            `Неправильно! Ответ: ${correct.name}`;

        feedback.style.color = "#c03939";

        buttons.forEach(button => {

            if (button.dataset.code === correct.code) {
                button.classList.add("correct");
            }

        });
    }

    scoreDisplay.textContent = `Счёт: ${score}`;

    nextBtn.classList.remove("hidden");

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "Результаты";
        progress.style.width = "100%";
    }
}


// ===== 12. СЛЕДУЮЩИЙ ВОПРОС =====

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResults();
    }
}


// ===== 13. РЕЗУЛЬТАТЫ =====

function showResults() {

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const total = questions.length;

    const percentage = Math.round(
        (score / total) * 100
    );

    let message;

    if (score === total) {
        message = "Идеальный результат! 🏆";
    } else if (percentage >= 80) {
        message = "Потрясающее знание флагов! 🌍";
    } else if (percentage >= 60) {
        message = "Очень хороший результат! ⭐";
    } else if (percentage >= 40) {
        message = "Неплохо! Есть куда расти! 💪";
    } else {
        message = "Время изучать новые флаги! 📚";
    }

    finalScore.innerHTML = `
        ${message}<br><br>
        Правильных ответов: ${score} из ${total}<br>
        Результат: ${percentage}%
    `;

    restartBtn.textContent = "Вернуться в меню";
}


// ===== 14. УПРАВЛЕНИЕ КНОПКАМИ =====

startBtn.addEventListener("click", startGame);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", () => {

    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");

    updateSettings();
});


// ===== 15. ПЕРВОНАЧАЛЬНАЯ НАСТРОЙКА =====

updateSettings();
