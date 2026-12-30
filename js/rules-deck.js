// ===== ПРАВИЛА АВАТАРОВ – ДАННЫЕ СЛАЙДОВ =====
const RULES_SLIDES_RU = [
  {
    cover: true,
    eyebrow: 'Академия Яковлева',
    title: 'Внешний вид служебных аватаров',
    blocks: [
      { type: 'text', text: 'Руководство по оформлению аватаров. Листайте свайпом или кнопками ‹ › внизу.' },
    ],
  },
  {
    eyebrow: '01',
    title: 'Зачем нужен дресс-код?',
    blocks: [
      {
        type: 'checklist',
        items: [
          'Единый стиль – все узнают своих с первого взгляда',
          'Узнаваемость Академии на любом мероприятии',
          'Атмосфера погружения в авиационную тематику',
          'Уважение к окружающим и другим участникам',
          'Корпоративная культура сообщества',
        ],
      },
    ],
  },
  {
    eyebrow: '02',
    title: 'Какие аватары допускаются?',
    blocks: [
      {
        type: 'cards',
        cards: [
          { type: 'allowed', label: '✓ Разрешено', items: ['Человек', 'Гуманоидный фурри', 'Гуманоидный робот'] },
          { type: 'forbidden', label: '✕ Запрещено', items: ['Loli', 'Babyfur', 'Brony', 'NSFW'] },
        ],
      },
    ],
  },
  {
    eyebrow: '03',
    title: 'Если ваш аватар – человек',
    blocks: [
      { type: 'text', text: 'Главное требование простое: соблюдайте форму одежды и требования Академии.' },
      {type: 'checklist',
      items: [
        'Форма соответствует установленному образцу',
        'Погоны и знаки различия на своих местах',
        'Внешний вид опрятный и аккуратный',
        'Отсутствуют неуставные элементы',
      ],
      }
    ],
  },
  {
    eyebrow: '04',
    title: 'Если ваш аватар – фурри',
    blocks: [
      {
        type: 'checklist',
        items: [
          'Форма должна сидеть корректно, без искажений силуэта',
          'Шевроны должны быть читаемыми',
          'Большие хвосты могут мешать, когда Вы сидите в кабине самолета',
        ],
      },
    ],
  },
  {
    eyebrow: '05',
    title: 'Если ваш аватар – робот',
    blocks: [
      {
        type: 'cards',
        cards: [
          { type: 'allowed', label: '✓ Допускается', items: ['Конструктивные особенности модели', 'Неоновые конструктивные элементы'] },
          { type: 'warning', label: '⚠ Нежелательно', items: ['Военная одежда с неоновой подсветкой'] },
        ],
      },
    ],
  },
  {
    eyebrow: '06',
    title: 'Формы одежды',
    blocks: [
      {
        type: 'cards',
        cards: [
          { type: 'allowed', label: 'Повседневная', items: ['Для обычных сборов и патрулей'] },
          { type: 'allowed', label: 'Полевая', items: ['Для учений и полевых мероприятий'] },
          { type: 'allowed', label: 'Лётная', items: ['Для полётов и лётных ивентов'] },
        ],
      },
    ],
  },
  {
    eyebrow: '07',
    title: 'Нашивки и флаги',
    blocks: [
      {
        type: 'cards',
        cards: [
          { type: 'allowed', label: 'Правое плечо', items: ['Шеврон Академии', 'Флаг ВКС или ВМФ'] },
          { type: 'allowed', label: 'Основной шеврон', items: ['Флаг государства рождения, проживания или гражданства', 'При двойном гражданстве или если страна проживания отличается от страны гражданства можно разместить оба флага', 'Два флага разделяются диагональю от левого верхнего угла к правому нижнему'] },
          { type: 'allowed', label: 'Переключаемый шеврон', items: ['Можно установить флаг государства, которого больше не существует', 'Переключатель выключен по умолчанию'] },
          { type: 'forbidden', label: 'Запрещено', items: ['Флаги ЛГБТК+ и флаги фэндомов', 'Символика батальонов СС, свастики, логотипы 3-й ОШБ, полка «Кастуся Калиновского», РДК и других нацистских объединений'] },
        ],
      },
      {
        type: 'text',
        text: 'На основном шевроне должен быть флаг государства. Запрещённую символику нельзя изображать ни на одном шевроне.',
      },
      { type: 'link', href: '/assets/rules/prikaz-102r.pdf', label: 'Открыть Приказ №102-р – шаблоны шевронов' },
    ],
  },
  {
    eyebrow: '08',
    title: 'Общая схема размещения знаков',
    blocks: [
      { type: 'text', text: 'Общий принцип, принятый в ВС РФ (Приказ МО РФ №300): рукав делится на общее и частное. Схема Академии следует той же логике.' },
      { type: 'image', src: '/assets/rules/sleeve-scheme.svg', alt: 'Правый рукав: сверху шеврон Академии, под ним флаг ВКС или ВМФ. На основном шевроне — флаг государства рождения, проживания или гражданства; допускается переключаемый флаг исторического государства.', wide: true },
    ],
  },
  {
    eyebrow: '09',
    title: 'Аксессуары',
    blocks: [
      {
        type: 'cards',
        cards: [
          { type: 'allowed', label: '✓ Допускается', items: ['Очки', 'Планшеты', 'Рации', 'Бронежилеты', 'Оружие', 'Часы', 'Кобуры'] },
          { type: 'warning', label: '⚠ Нежелательно', items: ['Чрезмерная RGB-подсветка', 'Неоновая военная одежда', 'Слишком большие хвосты'] },
        ],
      },
    ],
  },
  {
    eyebrow: '10',
    title: 'Свет и спецэффекты',
    blocks: [
      {
        type: 'cards',
        cards: [
          { type: 'allowed', label: '✓ Разрешено', items: ['Фонари', 'Сигнальные жезлы', 'Конструктивная подсветка роботов', 'Эффекты оружия'] },
          { type: 'forbidden', label: '✕ Запрещено', items: ['Эффекты, перекрывающие обзор окружающим'] },
        ],
      },
    ],
  },
  {
    eyebrow: '11',
    title: 'Анимации',
    blocks: [
      { type: 'text', text: 'Любые анимации разрешены. Единственное ограничение – они не должны:' },
      {
        type: 'checklist',
        items: [
          'Мешать проведению мероприятия',
          'Порочить честь и достоинство военнослужащего Академии',
          'Намеренно нарушать дисциплину',
        ],
      },
    ],
  },
  {
    eyebrow: '12',
    title: 'Лётная экипировка',
    blocks: [
      { type: 'text', text: 'Главное – не использовать лишние металлические элементы.' },
      {
        type: 'cards',
        cards: [
          { type: 'allowed', label: '✓ Допускается', items: ['Элементы подвесной системы', 'ППК', 'Штатная фурнитура'] },
        ],
      },
    ],
  },
  {
    eyebrow: '13',
    title: 'Оптимизация – это рекомендация',
    blocks: [
      { type: 'text', text: 'Из-за оружия и интерактивных систем многие служебные аватары автоматически получают рейтинг Poor или Very Poor. Рейтинг VRChat не является критерием допуска.' },
      {
        type: 'checklist',
        items: ['По возможности оптимизируйте материалы', 'Оптимизируйте текстуры', 'Следите за количеством PhysBones'],
      },
    ],
  },
  {
    eyebrow: 'Финал',
    title: 'Итоговый чек-лист',
    blocks: [
      {
        type: 'checklist',
        items: [
          'Надета нужная форма',
          'Погоны соответствуют званию',
          'Установлены правильные шевроны',
          'Размещены правильные флаги',
          'Отсутствует запрещённая символика',
          'Спецэффекты не мешают окружающим',
          'Внешний вид соответствует атмосфере Академии',
        ],
      },
    ],
  },
];

// Английские слайды подключаются отдельным файлом js/rules-deck-en.js (window.RULES_SLIDES_EN)
const RULES_LANG = document.documentElement.lang === 'en' ? 'en' : 'ru';
const RULES_SLIDES = (RULES_LANG === 'en' && window.RULES_SLIDES_EN) || RULES_SLIDES_RU;
const RULES_UI = {
  ru: { slide: n => `Слайд ${n}`, start: 'Начать', cover: 'Обложка', slides: 'Слайды' },
  en: { slide: n => `Slide ${n}`, start: 'Start', cover: 'Cover', slides: 'Slides' },
}[RULES_LANG];

// ===== РЕНДЕР БЛОКОВ =====
function renderRulesBlock(block) {
  switch (block.type) {
    case 'text':
      return `<p class="rules-slide-text">${block.text}</p>`;
    case 'checklist':
      return `<ul class="rules-slide-checklist">${block.items.map(i => `<li>${i}</li>`).join('')}</ul>`;
    case 'cards':
      return `<div class="rules-cards">${block.cards.map(c => `
        <div class="rules-card rules-card-${c.type}">
          <span class="rules-card-label">${c.label}</span>
          <ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
      `).join('')}</div>`;
    case 'image':
      return `<img class="rules-slide-img${block.wide ? ' rules-slide-img--wide' : ''}" src="${block.src}" alt="${block.alt}" loading="lazy">`;
    case 'imageRow':
      return `<div class="rules-slide-img-row">${block.images.map(i => `<img src="${i.src}" alt="${i.alt}" loading="lazy">`).join('')}</div>`;
    case 'link':
      return `<a class="rules-source-link" href="${block.href}" target="_blank" rel="noopener">↗ ${block.label}</a>`;
    default:
      return '';
  }
}

function renderRulesSlide(slide, index) {
  const cover = slide.cover
    ? `<button class="rules-cover-btn" type="button" onclick="goToRulesSlide(1)">${RULES_UI.start} →</button>`
    : '';
  return `
    <div class="rules-slide${slide.cover ? ' rules-slide--cover' : ''}${index === 0 ? ' active' : ''}" data-index="${index}">
      <div class="rules-slide-inner">
        <p class="rules-slide-eyebrow">${slide.eyebrow}</p>
        <h3 class="rules-slide-title">${slide.title}</h3>
        ${slide.blocks.map(renderRulesBlock).join('')}
        ${cover}
      </div>
    </div>
  `;
}

// Лента слайдов под колодой: номер + заголовок вместо безликих точек
function renderRulesStrip() {
  return RULES_SLIDES.map((slide, i) => {
    const num = slide.cover ? '00' : (/^\d+$/.test(slide.eyebrow) ? slide.eyebrow : '✓');
    const title = slide.cover ? RULES_UI.cover : slide.title;
    return `<button class="rules-strip-item${i === 0 ? ' active' : ''}" type="button" aria-label="${RULES_UI.slide(i + 1)}: ${title}"${i === 0 ? ' aria-current="true"' : ''} onclick="goToRulesSlide(${i})"><span class="rules-strip-num">${num}</span><span class="rules-strip-title">${title}</span></button>`;
  }).join('');
}

// ===== СОСТОЯНИЕ И НАВИГАЦИЯ =====
const rulesDeckState = { current: 0, total: RULES_SLIDES.length };

function initRulesDeck() {
  const viewport = document.getElementById('rulesDeckViewport');
  const dotsContainer = document.getElementById('rulesDeckDots');
  const counter = document.getElementById('rulesDeckCounter');
  if (!viewport) return;

  viewport.innerHTML = RULES_SLIDES.map(renderRulesSlide).join('');

  // Точки заменены лентой слайдов
  if (dotsContainer) dotsContainer.remove();
  const strip = document.createElement('nav');
  strip.className = 'rules-deck-strip';
  strip.id = 'rulesDeckStrip';
  strip.setAttribute('aria-label', RULES_UI.slides);
  strip.innerHTML = renderRulesStrip();
  viewport.after(strip);
  // Колесо мыши над лентой листает её вбок, а не страницу
  strip.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = strip.scrollWidth - strip.clientWidth;
    if (max <= 0) return;
    const atStart = strip.scrollLeft <= 0 && e.deltaY < 0;
    const atEnd = strip.scrollLeft >= max - 1 && e.deltaY > 0;
    if (atStart || atEnd) return; // дальше крутить некуда — отдаём прокрутку странице
    e.preventDefault();
    strip.scrollLeft += e.deltaY;
  }, { passive: false });

  if (counter) {
    counter.textContent = `1 / ${rulesDeckState.total}`;
    counter.setAttribute('aria-live', 'polite');
  }
  updateRulesNavButtons();
  initRulesDeckGestures(viewport);
}

// Свайп по слайду и стрелки клавиатуры, когда фокус внутри колоды
function initRulesDeckGestures(viewport) {
  let startX = 0, startY = 0, tracking = false;
  viewport.style.touchAction = 'pan-y';
  viewport.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) { tracking = false; return; }
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });
  viewport.addEventListener('touchend', e => {
    if (!tracking) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    goToRulesSlide(rulesDeckState.current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  const deck = viewport.closest('.rules-deck');
  if (deck) {
    deck.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goToRulesSlide(rulesDeckState.current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goToRulesSlide(rulesDeckState.current - 1); }
    });
  }
}

function goToRulesSlide(index) {
  const slides = document.querySelectorAll('.rules-slide');
  const dots = document.querySelectorAll('.rules-strip-item');
  const counter = document.getElementById('rulesDeckCounter');
  const total = rulesDeckState.total;
  if (total === 0) return;

  const next = Math.max(0, Math.min(total - 1, index));
  slides[rulesDeckState.current]?.classList.remove('active');
  dots[rulesDeckState.current]?.classList.remove('active');
  dots[rulesDeckState.current]?.removeAttribute('aria-current');
  rulesDeckState.current = next;
  slides[next]?.classList.add('active');
  dots[next]?.classList.add('active');
  dots[next]?.setAttribute('aria-current', 'true');
  if (counter) counter.textContent = `${next + 1} / ${total}`;
  updateRulesNavButtons();

  // Прокрутить ленту так, чтобы активный слайд был виден (без прокрутки страницы)
  const strip = document.getElementById('rulesDeckStrip');
  const chip = dots[next];
  if (strip && chip) {
    const target = chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }
}

function updateRulesNavButtons() {
  const prevBtn = document.getElementById('rulesPrevBtn');
  const nextBtn = document.getElementById('rulesNextBtn');
  if (prevBtn) prevBtn.disabled = rulesDeckState.current === 0;
  if (nextBtn) nextBtn.disabled = rulesDeckState.current === rulesDeckState.total - 1;
}

window.rulesDeckNext = function() { goToRulesSlide(rulesDeckState.current + 1); };
window.rulesDeckPrev = function() { goToRulesSlide(rulesDeckState.current - 1); };
window.goToRulesSlide = goToRulesSlide;

document.addEventListener('DOMContentLoaded', initRulesDeck);
