const container = document.querySelector('#app');
const boxes = document.querySelectorAll('.meta');

// Передаем скорость из data-атрибутов в CSS переменные (выполнить один раз)
boxes.forEach(box => {
  box.style.setProperty('--speed', box.dataset.speed);
});

let reqId = null;

window.addEventListener('mousemove', (e) => {
  // Отменяем предыдущий кадр, если мышь двигается быстрее, чем обновляется экран
  if (reqId) cancelAnimationFrame(reqId);

  reqId = requestAnimationFrame(() => {
    // Находим центр экрана
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Смещение мыши относительно центра (в пикселях)
    const moveX = e.clientX - centerX;
    const moveY = e.clientY - centerY;

    // Записываем эти значения в контейнер, элементы внутри подхватят их
    container.style.setProperty('--move-x', `${moveX}px`);
    container.style.setProperty('--move-y', `${moveY}px`);
  });
});


const translations = {
  kz: {
    title: "Мета-сұрақ қоймаңыз!",
    what_is_meta: "<strong>Мета-сұрақ</strong> — бұл негізгі сұрақтың алдында қойылатын, ешқандай пайдалы ақпарат бермейтін сұрақ. Мысалы: <strong class='tag yellow'>Сәлем, фронтендтен кім бар?</strong>, <strong class='tag blue'>React-ті кім жақсы біледі?</strong> немесе <strong class='tag pink'>Сұрақ қойсам бола ма?</strong>.",
    why_not: "— Неге бұлай істеуге болмайды?",
    explanation: "Сіз өзіңіздің және өзгелердің уақытын аласыз, сондай-ақ чатта флуд тудырасыз. Біреу сіздің <strong class='tag coral'>Сәлем!</strong> деген хабарламаңызға жауап бергенше, сіз мәселенің мәнін жазғанша, ал ол адам қайтып келіп оны оқығанша көп уақыт өтеді. Оның үстіне, көмектескісі келетін адам нақты мәселені көрмейінше, өзінің көмектесе алатын-алмайтынын білмейді.",
    wrong_title: "❌ Қате",
    right_title: "✅ Дұрыс",
    chat_w_1: "Бәріне сәлем!",
    chat_w_2: "Сәлем",
    chat_w_3: "Саған да сәлем!",
    chat_w_4: "Сәлем, сәлем",
    chat_r_1: "Бәріне сәлем, деректерді өңдеу үшін PUT немесе PATCH сұранысын қолданған дұрыс па?",
    chat_r_2: "Бұл сенің нені және қалай жаңартатыныңа байланысты. PUT барлық контентті жаңартады, ал PATCH тек бір бөлігін жаңартады.",
  },
  ru: {
    title: "Не задавайте мета-вопросы!",
    what_is_meta: "<strong>Мета-вопрос</strong> — это вопрос, который задается перед реальным вопросом, не несущий никакой полезной информации. Например: <strong class='tag yellow'>Привет, есть кто по фронтенду?</strong>, <strong class='tag blue'>Кто хорошо знает React?</strong> или <strong class='tag pink'>Можно задать вопрос?</strong>.",
    why_not: "— Но почему так делать не нужно?",
    explanation: "Вы тратите своё и чужое время, а так же побуждаете чат к флуду. Пока кто-то ответит на ваше <strong class='tag coral'>Привет!</strong>, пока вы напишете суть, пока человек вернется и прочитает её — проходит много времени. К тому же, потенциальный помощник не знает, в силах ли он помочь, пока не увидит саму проблему.",
    wrong_title: "❌ Не правильно",
    right_title: "✅ Правильно",
    chat_w_1: "Всем привет!",
    chat_w_2: "Привет",
    chat_w_3: "И тебе привет!",
    chat_w_4: "Привет, привет",
    chat_r_1: "Всем привет, для редактирования данных лучше использовать PUT или PATCH запрос?",
    chat_r_2: "Зависит от того, что и как ты обновляешь. PUT обновляет весь контент, PATCH обновляет часть.",
  }
};

// Определяем текущий язык (из localStorage или по умолчанию 'kz')
let currentLang = localStorage.getItem('lang') || 'kz';

const langToggle = document.getElementById('lang-toggle');

// Функция смены языка на странице
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang; // меняем атрибут тега <html>

  // Обновляем все текстовые блоки через innerHTML
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang][key]) {
      element.innerHTML = translations[lang][key];
    }
  });

  // Меняем текст самого переключателя на противоположный
  if (lang === 'kz') {
    langToggle.textContent = 'Русский';
  } else {
    langToggle.textContent = 'Қазақша';
  }
}

// Клик по надписи переключает язык на противоположный
langToggle.addEventListener('click', () => {
  const nextLang = currentLang === 'kz' ? 'ru' : 'kz';
  setLanguage(nextLang);
});

// Инициализация при первой загрузке
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
});
