'use strict';

/* ---------- languages ---------- */
const STR = {
  en: {
    tagline: 'A quiz night for your friends, run by a very serious white creature.',
    join: 'Join a game', code: 'Room code', name: 'Your name', enter: 'Enter',
    quizzes: 'Quizzes', newQuiz: 'New quiz', importQuiz: 'Import file', sample: 'sample',
    host: 'Host', edit: 'Edit', copy: 'Copy', exportQuiz: 'Export', del: 'Delete', delSure: 'Delete this quiz?',
    title: 'Quiz title', question: 'Question', questionText: 'Question text', image: 'Image', audio: 'Audio', remove: 'Remove',
    answers: 'Answers (mark the correct one)', answer: 'Answer', addQ: 'Add question', seconds: 'Seconds', save: 'Save', back: 'Back',
    needTitle: 'Give the quiz a title.', needQ: 'Question {n} needs text, an image or audio.', needA: 'Question {n} needs at least two answers and a correct one among them.',
    tooBig: 'Audio file is over 1.5 MB. Trim it first.', badFile: 'That file is not a quiz.', saveFail: 'Could not save: ',
    mode: 'Game mode', classic: 'Classic', classicD: 'Four boxes. Pick one.', zombie: 'Zombie Gubbys', zombieD: 'Shoot the one wearing the right answer before it reaches you.', conveyor: 'Conveyor', conveyorD: 'Answers ride a belt past you. Grab the right one.',
    hostPlays: 'I also play', open: 'Open room', invite: 'Send this to friends', copyLink: 'Copy link', copied: 'Copied',
    players: 'Players', waiting: 'Waiting for people to join.', start: 'Start', waitHost: 'You are in. Waiting for the host to start.',
    connecting: 'Connecting', noRoom: 'Could not reach that room. Check the code and that the host tab is open.', lost: 'Connection to the host was lost.', netFail: 'Networking failed: ',
    locked: 'Answer locked in.', answered: 'answered', right: 'Correct', wrong: 'Wrong', timeUp: 'Time is up', correctWas: 'Right answer',
    next: 'Next question', finish: 'Show results', results: 'Final score', points: 'pts', again: 'Back to start', playAudio: 'Play audio', pick: 'Pick', skip: 'End question',
    lanHint: 'LAN mode. Friends must be on the same Radmin VPN or Wi-Fi network.',
  },
  ru: {
    tagline: 'Квиз для своих. Ведущий — очень серьёзное белое существо.',
    join: 'Войти в игру', code: 'Код комнаты', name: 'Ваше имя', enter: 'Войти',
    quizzes: 'Викторины', newQuiz: 'Новая викторина', importQuiz: 'Загрузить файл', sample: 'пример',
    host: 'Провести', edit: 'Изменить', copy: 'Копия', exportQuiz: 'Скачать', del: 'Удалить', delSure: 'Удалить эту викторину?',
    title: 'Название', question: 'Вопрос', questionText: 'Текст вопроса', image: 'Картинка', audio: 'Аудио', remove: 'Убрать',
    answers: 'Ответы (отметьте верный)', answer: 'Ответ', addQ: 'Добавить вопрос', seconds: 'Секунды', save: 'Сохранить', back: 'Назад',
    needTitle: 'Дайте викторине название.', needQ: 'В вопросе {n} нужен текст, картинка или аудио.', needA: 'В вопросе {n} нужно минимум два ответа, и один из них верный.',
    tooBig: 'Аудио больше 1,5 МБ. Обрежьте его.', badFile: 'Это не файл викторины.', saveFail: 'Не удалось сохранить: ',
    mode: 'Режим игры', classic: 'Классика', classicD: 'Четыре кнопки. Выберите одну.', zombie: 'Зомби-Габби', zombieD: 'Стреляйте в того, на ком верный ответ, пока он не дошёл.', conveyor: 'Конвейер', conveyorD: 'Ответы едут по ленте. Хватайте верный.',
    hostPlays: 'Я тоже играю', open: 'Открыть комнату', invite: 'Отправьте друзьям', copyLink: 'Копировать ссылку', copied: 'Скопировано',
    players: 'Игроки', waiting: 'Ждём игроков.', start: 'Начать', waitHost: 'Вы в игре. Ждём, пока ведущий начнёт.',
    connecting: 'Подключение', noRoom: 'Комната не найдена. Проверьте код и открыта ли вкладка ведущего.', lost: 'Связь с ведущим потеряна.', netFail: 'Ошибка сети: ',
    locked: 'Ответ принят.', answered: 'ответили', right: 'Верно', wrong: 'Неверно', timeUp: 'Время вышло', correctWas: 'Правильный ответ',
    next: 'Следующий вопрос', finish: 'Показать итоги', results: 'Итоговый счёт', points: 'очк.', again: 'В начало', playAudio: 'Слушать', pick: 'Выбрать', skip: 'Завершить вопрос',
    lanHint: 'Локальный режим. Друзья должны быть в той же сети Radmin VPN или Wi-Fi.',
  },
  kk: {
    tagline: 'Достарға арналған викторина. Жүргізушісі — өте байсалды ақ жәндік.',
    join: 'Ойынға қосылу', code: 'Бөлме коды', name: 'Атыңыз', enter: 'Кіру',
    quizzes: 'Викториналар', newQuiz: 'Жаңа викторина', importQuiz: 'Файл жүктеу', sample: 'үлгі',
    host: 'Өткізу', edit: 'Өзгерту', copy: 'Көшірме', exportQuiz: 'Сақтап алу', del: 'Жою', delSure: 'Бұл викторинаны жою керек пе?',
    title: 'Атауы', question: 'Сұрақ', questionText: 'Сұрақ мәтіні', image: 'Сурет', audio: 'Аудио', remove: 'Алып тастау',
    answers: 'Жауаптар (дұрысын белгілеңіз)', answer: 'Жауап', addQ: 'Сұрақ қосу', seconds: 'Секунд', save: 'Сақтау', back: 'Артқа',
    needTitle: 'Викторинаға атау беріңіз.', needQ: '{n}-сұраққа мәтін, сурет немесе аудио керек.', needA: '{n}-сұраққа кемінде екі жауап керек, біреуі дұрыс болуы тиіс.',
    tooBig: 'Аудио 1,5 МБ-тан үлкен. Қысқартыңыз.', badFile: 'Бұл викторина файлы емес.', saveFail: 'Сақталмады: ',
    mode: 'Ойын түрі', classic: 'Классика', classicD: 'Төрт батырма. Біреуін таңдаңыз.', zombie: 'Зомби Габбилер', zombieD: 'Дұрыс жауабы барын жетіп келмей тұрып атыңыз.', conveyor: 'Конвейер', conveyorD: 'Жауаптар таспамен өтеді. Дұрысын ұстаңыз.',
    hostPlays: 'Мен де ойнаймын', open: 'Бөлме ашу', invite: 'Достарға жіберіңіз', copyLink: 'Сілтемені көшіру', copied: 'Көшірілді',
    players: 'Ойыншылар', waiting: 'Ойыншыларды күтіп тұрмыз.', start: 'Бастау', waitHost: 'Сіз ойындасыз. Жүргізушінің бастауын күтіңіз.',
    connecting: 'Қосылуда', noRoom: 'Бөлме табылмады. Кодты және жүргізуші бетінің ашық екенін тексеріңіз.', lost: 'Жүргізушімен байланыс үзілді.', netFail: 'Желі қатесі: ',
    locked: 'Жауап қабылданды.', answered: 'жауап берді', right: 'Дұрыс', wrong: 'Қате', timeUp: 'Уақыт бітті', correctWas: 'Дұрыс жауап',
    next: 'Келесі сұрақ', finish: 'Нәтижені көрсету', results: 'Қорытынды ұпай', points: 'ұпай', again: 'Басына оралу', playAudio: 'Тыңдау', pick: 'Таңдау', skip: 'Сұрақты аяқтау',
    lanHint: 'Жергілікті режим. Достарыңыз бір Radmin VPN не Wi-Fi желісінде болуы керек.',
  },
};
const EXTRA = {"en": {"bots": "Bot Gubbys", "botSkill": "Bot brains", "dumb": "Potato", "mid": "Normal", "smart": "Genius", "workshop": "Workshop", "signIn": "Sign in with Google", "nick": "Author name everyone will see (do not use your real name):", "signOut": "Sign out", "publish": "Publish", "published": "Published to the workshop.", "download": "Download", "downloaded": "Saved to your quizzes.", "by": "by", "loading": "Loading", "empty": "Nothing here yet. Publish the first one.", "noSetup": "The workshop is not connected yet. See README, section Workshop.", "wsFail": "Workshop error: ", "needSignIn": "Sign in to publish.", "tooLarge": "This quiz is too large for the workshop.", "unpublish": "Unpublish", "says": ["I have not studied.", "Click me again. I dare you.", "The answer is probably Gubby.", "I am very serious right now.", "My legs are all here.", "Is it snack time?"]}, "ru": {"bots": "Боты-Габби", "botSkill": "Ум ботов", "dumb": "Картошка", "mid": "Обычный", "smart": "Гений", "workshop": "Мастерская", "signIn": "Войти через Google", "nick": "Имя автора, которое увидят все (не используйте настоящее):", "signOut": "Выйти", "publish": "Опубликовать", "published": "Опубликовано в мастерской.", "download": "Скачать себе", "downloaded": "Сохранено в ваши викторины.", "by": "автор", "loading": "Загрузка", "empty": "Пока пусто. Опубликуйте первую.", "noSetup": "Мастерская ещё не подключена. См. README, раздел Workshop.", "wsFail": "Ошибка мастерской: ", "needSignIn": "Войдите, чтобы опубликовать.", "tooLarge": "Викторина слишком большая для мастерской.", "unpublish": "Снять с публикации", "says": ["Я не готовился.", "Нажми ещё раз. Рискни.", "Ответ, наверное, Габби.", "Я сейчас очень серьёзен.", "Все лапы на месте.", "Уже пора есть?"]}, "kk": {"bots": "Бот Габбилер", "botSkill": "Боттың ақылы", "dumb": "Картоп", "mid": "Орташа", "smart": "Данышпан", "workshop": "Шеберхана", "signIn": "Google арқылы кіру", "nick": "Бәрі көретін автор аты (шын атыңызды жазбаңыз):", "signOut": "Шығу", "publish": "Жариялау", "published": "Шеберханаға жарияланды.", "download": "Жүктеп алу", "downloaded": "Викториналарыңызға сақталды.", "by": "авторы", "loading": "Жүктелуде", "empty": "Әзірге бос. Біріншісін жариялаңыз.", "noSetup": "Шеберхана әлі қосылмаған. README ішіндегі Workshop бөлімін қараңыз.", "wsFail": "Шеберхана қатесі: ", "needSignIn": "Жариялау үшін кіріңіз.", "tooLarge": "Викторина шеберхана үшін тым үлкен.", "unpublish": "Жариялаудан алу", "says": ["Мен дайындалмадым.", "Тағы бір рет басып көр.", "Жауабы Габби шығар.", "Мен қазір өте байсалдымын.", "Аяқтарым түгел.", "Тамақ уақыты болды ма?"]}};
for (const k in EXTRA) Object.assign(STR[k], EXTRA[k]);
let lang = localStorage.getItem('gq-lang') || ({ ru: 'ru', kk: 'kk' }[navigator.language.slice(0, 2)] || 'en');
const t = (key, n) => (STR[lang][key] || key).replace('{n}', n);

/* ---------- helpers ---------- */
const app = document.getElementById('app');

// All user content goes through textContent / properties, never innerHTML.
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== 'list') el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...kids.flat().filter((k) => k != null && k !== false));
  return el;
}

const ICONS = {
  play: 'M6 3l14 9-14 9V3z',
  x: 'M18 6L6 18M6 6l12 12',
};
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'icon');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}

const uid = () => Math.random().toString(36).slice(2, 10);
const safeMedia = (src, kind) => (typeof src === 'string' && src.startsWith(`data:${kind}/`) ? src : '');
const sprite = (kind) => (window.gubbySprites && window.gubbySprites[kind]) || 'assets/gubby.webp';

let currentAudio;
function playSound(src) {
  if (currentAudio) currentAudio.pause();
  currentAudio = new Audio(src);
  currentAudio.play().catch(() => {});
}

const squeak = () => playSound('assets/gubby.mp3');

function talkingGubby(stage) {
  const lines = STR[lang].says;
  let n = Math.random() * lines.length | 0;
  const bubble = h('p', { class: 'bubble', role: 'status' }, lines[n]);
  return h('div', { class: 'buddy' }, bubble, h('button', {
    type: 'button', class: 'poke', 'aria-label': 'Gubby',
    onclick: () => { n = (n + 1) % lines.length; bubble.textContent = lines[n]; squeak(); },
  }, stage));
}

function gubbyRain() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rain = h('div', { class: 'rain', 'aria-hidden': 'true' }, Array.from({ length: 18 }, () => h('img', {
    src: sprite('front'), alt: '',
    style: `left:${Math.random() * 95}%;width:${36 + Math.random() * 50}px;animation-delay:${Math.random() * 1.2}s`,
  })));
  document.body.append(rain);
  setTimeout(() => rain.remove(), 4200);
}

let cleanups = [];
function show(...nodes) {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  app.replaceChildren(...nodes.filter(Boolean));
  window.scrollTo(0, 0);
}
let rerender = () => {};

/* ---------- quiz storage (IndexedDB, because media is large) ---------- */
const db = new Promise((resolve, reject) => {
  const req = indexedDB.open('gubby-questionie', 1);
  req.onupgradeneeded = () => req.result.createObjectStore('quizzes', { keyPath: 'id' });
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
async function store(mode, fn) {
  const tx = (await db).transaction('quizzes', mode);
  const req = fn(tx.objectStore('quizzes'));
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}

const blankQuestion = () => ({ text: '', image: '', audio: '', seconds: 20, correct: 0, answers: [0, 1, 2, 3].map(() => ({ text: '', image: '', audio: '' })) });

function cleanQuiz(raw) {
  if (!raw || !Array.isArray(raw.questions) || !raw.questions.length) throw new Error('bad quiz');
  const media = (o) => ({ text: String(o.text || '').slice(0, 300), image: safeMedia(o.image, 'image'), audio: safeMedia(o.audio, 'audio') });
  return {
    id: uid(),
    title: String(raw.title || 'Quiz').slice(0, 120),
    questions: raw.questions.map((q) => {
      const answers = [0, 1, 2, 3].map((i) => media((q.answers || [])[i] || {}));
      return { ...media(q), answers, correct: [0, 1, 2, 3].includes(q.correct) ? q.correct : 0, seconds: Math.min(120, Math.max(5, Number(q.seconds) || 20)) };
    }),
  };
}

function sampleQuiz() {
  const pic = (body) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff"/>${body}</svg>`);
  const q = (text, answers, correct) => ({ text, image: '', audio: '', seconds: 20, correct, answers: answers.map((a) => ({ text: '', image: '', audio: '', ...(typeof a === 'string' ? { text: a } : a) })) });
  const s = {
    en: ['Gubby general knowledge', 'How many legs does Gubby stand on?', 'What is the capital of Kazakhstan?', 'Which one is a circle?'],
    ru: ['Общие знания от Габби', 'На скольких лапах стоит Габби?', 'Столица Казахстана?', 'Где здесь круг?'],
    kk: ['Габбиден жалпы білім', 'Габби неше аяқпен тұрады?', 'Қазақстанның астанасы қай қала?', 'Қайсысы дөңгелек?'],
  }[lang];
  const city = { en: ['Almaty', 'Astana', 'Shymkent', 'Karaganda'], ru: ['Алматы', 'Астана', 'Шымкент', 'Караганда'], kk: ['Алматы', 'Астана', 'Шымкент', 'Қарағанды'] }[lang];
  return {
    id: 'sample', title: s[0],
    questions: [
      q(s[1], ['2', '4', '6', '8'], 1),
      q(s[2], city, 1),
      q(s[3], [
        { image: pic('<rect x="40" y="40" width="120" height="120" fill="#141413"/>') },
        { image: pic('<path d="M100 30L175 165H25z" fill="#141413"/>') },
        { image: pic('<circle cx="100" cy="100" r="70" fill="#1E7F46"/>') },
        { image: pic('<path d="M30 100h140M100 30v140" stroke="#141413" stroke-width="24"/>') },
      ], 2),
    ],
  };
}

/* ---------- home ---------- */
async function home() {
  rerender = home;
  let saved = [];
  try { saved = await store('readonly', (s) => s.getAll()); } catch (e) { console.warn(e); }

  const room = new URLSearchParams(location.search).get('room') || '';
  const codeInput = h('input', { value: room.toUpperCase(), maxLength: 5, autocomplete: 'off', class: 'mono' });
  const nameInput = h('input', { value: localStorage.getItem('gq-name') || '', maxLength: 16, autocomplete: 'off' });
  const joinForm = h('form', {
    class: 'join', onsubmit: (e) => {
      e.preventDefault();
      const code = codeInput.value.trim().toUpperCase();
      const name = nameInput.value.trim();
      if (!code || !name) return (code ? nameInput : codeInput).focus();
      localStorage.setItem('gq-name', name);
      joinRoom(code, name);
    },
  },
  h('h2', null, t('join')),
  h('label', null, t('code'), codeInput),
  h('label', null, t('name'), nameInput),
  h('button', { class: 'primary' }, t('enter')));

  const importInput = h('input', {
    type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => {
      try {
        const quiz = cleanQuiz(JSON.parse(await importInput.files[0].text()));
        await store('readwrite', (s) => s.put(quiz));
        home();
      } catch { alert(t('badFile')); }
    },
  });

  const row = (quiz, i, isSample) => h('li', null,
    h('span', { class: 'mono num' }, String(i + 1).padStart(2, '0')),
    h('span', { class: 'qtitle' }, quiz.title, h('small', { class: 'mono' }, ` ${quiz.questions.length} ${isSample ? '/ ' + t('sample') : ''}`)),
    h('span', { class: 'actions' },
      h('button', { class: 'primary', onclick: () => setup(quiz) }, t('host')),
      h('button', { onclick: () => editor(structuredClone(isSample ? { ...quiz, id: uid() } : quiz)) }, t(isSample ? 'copy' : 'edit')),
      !isSample && h('button', { onclick: () => download(quiz) }, t('exportQuiz')),
      !isSample && h('button', { onclick: () => publishQuiz(quiz) }, t('publish')),
      !isSample && h('button', { onclick: async () => { if (confirm(t('delSure'))) { await store('readwrite', (s) => s.delete(quiz.id)); home(); } } }, t('del'))));

  show(h('div', { class: 'split' },
    h('section', { class: 'side' },
      h('h1', null, "Gubby's ", h('em', null, 'Questionie')),
      h('p', { class: 'lead' }, t('tagline')),
      joinForm,
      talkingGubby(h('span', { class: 'gubby-stage', 'data-gubby3d': '' }, h('img', { src: 'assets/gubby.webp', alt: '' })))),
    h('section', null,
      h('div', { class: 'bar' }, h('h2', null, t('quizzes')),
        h('span', { class: 'actions' },
          h('button', { onclick: () => editor({ id: uid(), title: '', questions: [blankQuestion()] }) }, t('newQuiz')),
          h('button', { onclick: () => importInput.click() }, t('importQuiz')), importInput,
          h('button', { class: 'sticker', onclick: () => workshop() }, t('workshop')))),
      h('ol', { class: 'index' }, row(sampleQuiz(), 0, true), saved.map((q, i) => row(q, i + 1))))));
  if (room) nameInput.focus();
}

function download(quiz) {
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(quiz)], { type: 'application/json' })), download: (quiz.title.replace(/[\\/:*?"<>|]/g, '') || 'quiz') + '.json' });
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ---------- editor ---------- */
const readDataURL = (blob) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.onerror = () => reject(r.error);
  r.readAsDataURL(blob);
});

async function shrinkImage(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 900 / Math.max(bmp.width, bmp.height));
  const c = h('canvas', { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/webp', 0.82);
}

function mediaField(obj, kind) {
  const box = h('span', { class: 'media' });
  const draw = () => {
    const input = h('input', {
      type: 'file', accept: `${kind}/*`, hidden: true, onchange: async () => {
        const file = input.files[0];
        if (!file) return;
        if (kind === 'audio' && file.size > 1.5e6) return alert(t('tooBig'));
        try { obj[kind] = kind === 'image' ? await shrinkImage(file) : await readDataURL(file); draw(); } catch (e) { alert(String(e)); }
      },
    });
    box.replaceChildren(input, ...(obj[kind]
      ? [kind === 'image' ? h('img', { src: obj.image, class: 'thumb', alt: '' }) : h('button', { type: 'button', onclick: () => playSound(obj.audio) }, icon('play')),
        h('button', { type: 'button', title: t('remove'), onclick: () => { obj[kind] = ''; draw(); } }, icon('x'))]
      : [h('button', { type: 'button', onclick: () => input.click() }, t(kind))]));
  };
  draw();
  return box;
}

function editor(quiz) {
  rerender = () => editor(quiz);
  const list = h('div');
  const has = (o) => o.text.trim() || o.image || o.audio;
  const draw = () => list.replaceChildren(...quiz.questions.map((q, i) => h('fieldset', null,
    h('legend', { class: 'mono' }, `${t('question')} ${i + 1}`),
    h('textarea', { value: q.text, placeholder: t('questionText'), rows: 2, maxLength: 300, oninput: (e) => { q.text = e.target.value; } }),
    h('div', { class: 'tools' }, mediaField(q, 'image'), mediaField(q, 'audio'),
      h('label', { class: 'inline' }, t('seconds'), h('input', { type: 'number', min: 5, max: 120, value: q.seconds, oninput: (e) => { q.seconds = +e.target.value; } })),
      quiz.questions.length > 1 && h('button', { type: 'button', onclick: () => { quiz.questions.splice(i, 1); draw(); } }, t('del'))),
    h('p', { class: 'mono hint' }, t('answers')),
    q.answers.map((a, j) => h('div', { class: 'answer-row' },
      h('input', { type: 'radio', name: 'correct' + i, checked: q.correct === j, onchange: () => { q.correct = j; } }),
      h('input', { value: a.text, placeholder: `${t('answer')} ${j + 1}`, maxLength: 80, oninput: (e) => { a.text = e.target.value; } }),
      mediaField(a, 'image'), mediaField(a, 'audio'))))));
  draw();

  const save = async () => {
    if (!quiz.title.trim()) return alert(t('needTitle'));
    for (const [i, q] of quiz.questions.entries()) {
      if (!has(q)) return alert(t('needQ', i + 1));
      if (q.answers.filter(has).length < 2 || !has(q.answers[q.correct])) return alert(t('needA', i + 1));
    }
    try { await store('readwrite', (s) => s.put(quiz)); home(); } catch (e) { alert(t('saveFail') + e.message); }
  };

  show(h('div', { class: 'editor' },
    h('div', { class: 'bar' }, h('button', { onclick: home }, t('back')), h('button', { class: 'primary', onclick: save }, t('save'))),
    h('input', { class: 'title-input', value: quiz.title, placeholder: t('title'), maxLength: 120, oninput: (e) => { quiz.title = e.target.value; } }),
    list,
    h('button', { onclick: () => { quiz.questions.push(blankQuestion()); draw(); } }, t('addQ'))));
}

/* ---------- networking ----------
   Transports with the same shape. LAN: server.py relays messages (works over Radmin VPN).
   Internet: relayed through Firestore (relay.js), because direct WebRTC fails between many home networks.
   PeerJS is only used when no Firebase project is configured. */
const lan = fetch('api/info', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);

async function hostNet(code, onMessage, onLeave) {
  if (await lan) {
    const link = lanLink(code, 'host', (from, msg) => (msg.type === 'leave' ? onLeave(from) : onMessage(from, msg)));
    await link.open;
    return { send: (to, msg) => link.send(to, msg), close: link.close };
  }
  if (window.FIREBASE_CONFIG) return relayHost(code, onMessage, onLeave);
  const peer = new Peer('gubbyq-' + code);
  const conns = new Map();
  await new Promise((resolve, reject) => { peer.on('open', resolve); peer.on('error', reject); });
  peer.on('connection', (conn) => {
    conn.on('open', () => conns.set(conn.peer, conn));
    conn.on('data', (msg) => onMessage(conn.peer, msg));
    conn.on('close', () => { conns.delete(conn.peer); onLeave(conn.peer); });
  });
  return { send: (to, msg) => conns.get(to)?.send(msg), close: () => peer.destroy() };
}

async function clientNet(code, onMessage, onLost) {
  if (await lan) {
    const link = lanLink(code, uid() + uid(), (from, msg) => onMessage(msg), onLost);
    await link.open;
    return {
      send: (msg) => link.send('host', msg),
      close: () => { link.send('host', { type: 'leave' }); link.close(); },
    };
  }
  if (window.FIREBASE_CONFIG) return relayClient(code, onMessage, onLost);
  const peer = new Peer();
  return new Promise((resolve, reject) => {
    const fail = (e) => { peer.destroy(); reject(e); };
    const timer = setTimeout(() => fail(new Error('timeout')), 15000);
    peer.on('error', fail);
    peer.on('open', () => {
      const conn = peer.connect('gubbyq-' + code, { reliable: true });
      conn.on('data', onMessage);
      conn.on('close', onLost);
      conn.on('open', () => { clearTimeout(timer); resolve({ send: (m) => conn.send(m), close: () => peer.destroy() }); });
    });
  });
}

function lanLink(room, id, onMessage, onLost) {
  let alive = true;
  let queue = Promise.resolve();
  const call = async (path, body) => {
    const res = await fetch(path, body ? { method: 'POST', body: JSON.stringify(body) } : { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  };
  const open = call('api/open', { room, id });
  open.then(async () => {
    let failures = 0;
    while (alive) {
      try {
        for (const m of await call(`api/poll?room=${room}&id=${id}`)) if (alive) onMessage(m.from, m.msg);
        failures = 0;
      } catch {
        if (++failures > 3) { alive = false; onLost?.(); }
        await new Promise((r) => setTimeout(r, 1000));
      }
    }
  }, () => {});
  return {
    open,
    send: (to, msg) => { queue = queue.then(() => call('api/send', { room, to, from: id, msg })).catch((e) => console.warn(e)); },
    close: () => { alive = false; },
  };
}

/* ---------- host ---------- */
function setup(quiz) {
  rerender = () => setup(quiz);
  let mode = 'classic';
  const plays = h('input', { type: 'checkbox' });
  const name = h('input', { value: localStorage.getItem('gq-name') || 'Host', maxLength: 16 });
  const bots = h('select', null, [0, 1, 2, 3, 4, 5, 6].map((n) => h('option', { value: n }, n)));
  const skill = h('select', null, [[0.25, 'dumb'], [0.55, 'mid'], [0.9, 'smart']].map(([v, k]) => h('option', { value: v, selected: k === 'mid' }, t(k))));
  const open = h('button', {
    class: 'primary', onclick: () => {
      open.disabled = true;
      open.textContent = t('connecting');
      startHost(quiz, mode, plays.checked ? name.value.trim() || 'Host' : null, +bots.value, +skill.value).catch((e) => { alert(t('netFail') + (e.type || e.message)); setup(quiz); });
    },
  }, t('open'));
  show(h('div', { class: 'editor' },
    h('div', { class: 'bar' }, h('button', { onclick: home }, t('back'))),
    h('h1', null, quiz.title),
    h('h2', null, t('mode')),
    h('div', { class: 'modes' }, ['classic', 'zombie', 'conveyor'].map((m) => h('label', { class: 'mode ' + m },
      h('input', { type: 'radio', name: 'mode', checked: m === mode, onchange: () => { mode = m; } }),
      h('strong', null, t(m)), h('span', null, t(m + 'D'))))),
    h('label', { class: 'inline' }, plays, t('hostPlays')),
    h('label', null, t('name'), name),
    h('div', { class: 'tools' }, h('label', null, t('bots'), bots), h('label', null, t('botSkill'), skill)),
    open));
}

async function startHost(quiz, mode, myName, botCount = 0, botSkill = 0.55) {
  const code = Array.from({ length: 5 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random() * 31 | 0]).join('');
  const players = new Map(); // id -> {name, score, choice, gain}
  let index = -1;
  let phase = 'lobby';
  let timer;
  let botTimers = [];
  let deadline = 0;
  const net = await hostNet(code, onMessage, (id) => { if (players.delete(id)) update(); });
  const info = await lan;

  const board = () => [...players.values()].map((p) => ({ name: p.name, score: p.score })).sort((a, b) => b.score - a.score);
  const roster = () => [...players.values()].map((p) => p.name);
  const sendTo = (id, msg) => { if (id === 'me') render(msg); else if (!players.get(id)?.bot) net.send(id, msg); };
  const broadcast = (msg) => { for (const id of players.keys()) sendTo(id, msg); if (!myName) render(msg); };

  function questionMsg() {
    const { correct, ...q } = quiz.questions[index];
    return { type: 'question', mode, index, total: quiz.questions.length, question: q, left: Math.max(1, deadline - Date.now()) };
  }
  function addPlayer(id, raw) {
    let name = String(raw || 'Player').trim().slice(0, 16) || 'Player';
    const taken = new Set(roster());
    for (let n = 2, base = name; taken.has(name); n++) name = `${base} ${n}`;
    players.set(id, { name, score: 0, choice: null, gain: 0 });
  }
  function onMessage(id, msg) {
    if (msg?.type === 'hello' && !players.has(id)) {
      addPlayer(id, msg.name);
      if (phase === 'lobby') update();
      else if (phase === 'question') sendTo(id, questionMsg());
      else sendTo(id, { type: 'lobby', players: roster() });
    } else if (msg?.type === 'answer') answer(id, msg);
  }
  function answer(id, msg) {
    const p = players.get(id);
    const q = quiz.questions[index];
    if (!p || phase !== 'question' || msg.index !== index || p.choice !== null || ![0, 1, 2, 3].includes(msg.choice)) return;
    p.choice = msg.choice;
    p.gain = msg.choice === q.correct ? Math.round(500 + 500 * Math.max(0, deadline - Date.now()) / (q.seconds * 1000)) : 0;
    p.score += p.gain;
    update();
  }
  function update() {
    if (phase === 'lobby') return broadcast({ type: 'lobby', players: roster() });
    if (phase === 'question') {
      const done = [...players.values()].filter((p) => p.choice !== null).length;
      if (players.size && done === players.size) return reveal();
      const el = document.getElementById('answered');
      if (el) el.textContent = `${done} / ${players.size} ${t('answered')}`;
    }
  }
  function next() {
    index++;
    if (index >= quiz.questions.length) { phase = 'end'; return broadcast({ type: 'end', board: board() }); }
    phase = 'question';
    for (const p of players.values()) { p.choice = null; p.gain = 0; }
    deadline = Date.now() + quiz.questions[index].seconds * 1000;
    broadcast(questionMsg());
    botTimers.forEach(clearTimeout);
    botTimers = [...players].filter(([, p]) => p.bot).map(([id]) => {
      const q = quiz.questions[index];
      const wrong = [0, 1, 2, 3].filter((i) => i !== q.correct && (q.answers[i].text || q.answers[i].image || q.answers[i].audio));
      const choice = Math.random() < botSkill ? q.correct : wrong[Math.random() * wrong.length | 0];
      const round = index;
      return setTimeout(() => answer(id, { index: round, choice }), 1500 + Math.random() * q.seconds * 600);
    });
    clearTimeout(timer);
    timer = setTimeout(reveal, quiz.questions[index].seconds * 1000 + 300);
  }
  function reveal() {
    if (phase !== 'question') return;
    phase = 'reveal';
    clearTimeout(timer);
    botTimers.forEach(clearTimeout);
    const q = quiz.questions[index];
    const base = { type: 'reveal', correct: q.correct, answer: q.answers[q.correct], board: board(), last: index === quiz.questions.length - 1 };
    for (const [id, p] of players) sendTo(id, { ...base, choice: p.choice, gain: p.gain });
    if (!myName) render(base);
  }

  const host = {
    code,
    links: info ? info.urls.map((u) => `${u}/?room=${code}`) : [`${location.origin}${location.pathname}?room=${code}`],
    lan: !!info,
    start: next, next, reveal,
  };
  const render = makeView(host, (choice) => answer('me', { index, choice }), myName);
  if (myName) addPlayer('me', myName);
  ['Bubby', 'Zubby', 'Mubby', 'Tubby', 'Lubby', 'Dubby'].slice(0, botCount).forEach((botName, i) => {
    addPlayer('bot' + i, botName + ' (bot)');
    players.get('bot' + i).bot = true;
  });

  const leave = () => { clearTimeout(timer); botTimers.forEach(clearTimeout); net.close(); };
  window.addEventListener('pagehide', leave, { once: true });
  update();
}

/* ---------- player ---------- */
async function joinRoom(code, name) {
  show(h('p', { class: 'status' }, t('connecting')));
  let net;
  let render;
  let ended = false;
  try {
    net = await clientNet(code, (msg) => { if (msg.type === 'end') ended = true; render(msg); }, () => { if (!ended) fail(t('lost')); });
  } catch { return fail(t('noRoom')); }
  render = makeView(null, (choice, index) => net.send({ type: 'answer', choice, index }), name);
  show(h('p', { class: 'status' }, t('connecting')));
  net.send({ type: 'hello', name });
  window.addEventListener('pagehide', () => net.close(), { once: true });
}
function fail(text) {
  rerender = () => fail(text);
  show(h('div', { class: 'status' }, h('img', { src: 'assets/gubby.webp', alt: '' }), h('p', null, text), h('a', { href: './', class: 'button' }, t('again'))));
}

/* ---------- game screens (shared by host and players) ---------- */
function makeView(host, submit, myName) {
  let question; // last question message
  let picked = null;

  return function render(msg) {
    rerender = () => render(msg);
    if (msg.type === 'lobby') lobby(msg);
    else if (msg.type === 'question') {
      if (question?.index !== msg.index) { picked = null; question = { ...msg, deadline: Date.now() + msg.left }; }
      ask(question);
    } else if (msg.type === 'reveal') reveal(msg);
    else if (msg.type === 'end') end(msg);
  };

  function lobby({ players }) {
    const roster = h('ul', { class: 'roster' }, players.map((p) => h('li', null, h('img', { src: sprite('front'), alt: '' }), h('span', null, p))));
    if (!host) return show(h('div', { class: 'split' }, h('section', { class: 'side' }, h('h1', null, t('waitHost')), h('div', { class: 'gubby-stage', 'data-gubby3d': '' })), h('section', null, h('h2', null, `${t('players')} (${players.length})`), roster)));
    show(h('div', { class: 'split' },
      h('section', { class: 'side' },
        h('p', { class: 'mono hint' }, t('code')),
        h('p', { class: 'roomcode mono' }, host.code),
        h('h2', null, t('invite')),
        host.links.map((url) => h('div', { class: 'link' }, h('code', null, url), h('button', {
          onclick: (e) => navigator.clipboard?.writeText(url).then(() => { e.target.textContent = t('copied'); }),
        }, t('copyLink')))),
        host.lan && h('p', { class: 'hint' }, t('lanHint'))),
      h('section', null,
        h('h2', null, `${t('players')} (${players.length})`),
        players.length ? roster : h('p', { class: 'hint' }, t('waiting')),
        h('button', { class: 'primary big', disabled: !players.length, onclick: host.start }, t('start')))));
  }

  function prompt(q) {
    return h('div', { class: 'prompt' },
      safeMedia(q.image, 'image') && h('img', { src: q.image, alt: '' }),
      q.text && h('h1', null, q.text),
      safeMedia(q.audio, 'audio') && h('button', { class: 'listen', onclick: () => playSound(q.audio) }, icon('play'), t('playAudio')));
  }
  // Function declarations only below the return above: a const here would never be initialised.
  function answerBody(a) {
    return [
      safeMedia(a.image, 'image') && h('img', { src: a.image, alt: '' }),
      a.text && h('span', null, a.text),
    ].filter(Boolean);
  }

  function ask(msg) {
    const q = msg.question;
    const total = q.seconds * 1000;
    const left = () => Math.max(0, msg.deadline - Date.now());
    const canPlay = !!myName;
    const note = h('p', { class: 'mono hint', role: 'status' }, picked !== null ? t('locked') : '');
    const items = [];

    const choose = (i) => {
      if (picked !== null || !canPlay) return;
      picked = i;
      note.textContent = t('locked');
      items.forEach((el) => { el.classList.toggle('picked', +el.dataset.i === i); el.querySelector('.pick').disabled = true; });
      submit(i, msg.index);
    };

    q.answers.forEach((a, i) => {
      if (!(a.text || a.image || a.audio)) return;
      const n = items.length + 1;
      items.push(h('div', { class: `choice${picked === i ? ' picked' : ''}`, 'data-i': i },
        msg.mode !== 'classic' && h('img', { class: 'walker', src: sprite(msg.mode === 'zombie' ? 'zombie' : 'side'), alt: '', onclick: () => choose(i) }),
        h('button', { class: 'pick', disabled: !canPlay || picked !== null, onclick: () => choose(i) },
          h('kbd', null, n), answerBody(a), !a.text && !a.image && h('span', null, `${t('pick')} ${n}`)),
        safeMedia(a.audio, 'audio') && h('button', { class: 'sound', title: t('playAudio'), onclick: () => playSound(a.audio) }, icon('play'))));
    });

    const fill = h('i');
    const clock = h('span', { class: 'mono' });
    const arena = h('div', { class: 'arena ' + msg.mode }, items);
    show(h('div', { class: 'game' },
      h('div', { class: 'bar mono' }, h('span', null, `${msg.index + 1} / ${msg.total}`), clock),
      h('div', { class: 'timer' }, fill),
      prompt(q), arena, note,
      host && h('div', { class: 'bar' }, h('span', { id: 'answered', class: 'mono' }), h('button', { onclick: host.reveal }, t('skip')))));

    let frame;
    const lane = [2, 0, 3, 1]; // shuffles zombie positions so the order is not fixed
    const tick = () => {
      const ms = left();
      fill.style.width = (ms / total) * 100 + '%';
      clock.textContent = Math.ceil(ms / 1000);
      const elapsed = (total - ms) / 1000;
      if (msg.mode === 'zombie') {
        const p = 1 - ms / total;
        items.forEach((el, k) => {
          const sway = Math.sin(elapsed * 3 + k * 2) * 6;
          el.style.left = `${(lane[k] + 0.5) * (100 / 4)}%`;
          el.style.transform = `translate(calc(-50% + ${sway}px), ${p * 110 + (k % 2) * 25}px) scale(${0.75 + p * 0.25}) rotate(${sway / 2}deg)`;
        });
      } else if (msg.mode === 'conveyor') {
        const w = arena.clientWidth;
        const slot = Math.max(230, w / items.length);
        const loop = slot * items.length;
        items.forEach((el, k) => { el.style.transform = `translateX(${((k * slot + elapsed * 90) % loop) - slot + 10}px)`; });
      }
      frame = requestAnimationFrame(tick);
    };
    tick();

    const keys = (e) => {
      const el = items[+e.key - 1];
      if (el) choose(+el.dataset.i);
    };
    addEventListener('keydown', keys);
    cleanups.push(() => { cancelAnimationFrame(frame); removeEventListener('keydown', keys); });
    if (q.audio) playSound(safeMedia(q.audio, 'audio'));
  }

  function scoreList(board) {
    return h('ol', { class: 'index scores' }, board.map((p, i) => h('li', null,
      h('span', { class: 'mono num' }, String(i + 1).padStart(2, '0')),
      h('span', { class: 'qtitle' }, p.name),
      h('span', { class: 'mono' }, `${p.score} ${t('points')}`))));
  }

  function reveal(msg) {
    const mine = msg.choice !== undefined;
    const good = msg.choice === msg.correct;
    if (mine && good) gubbyRain();
    const verdict = !mine ? t('correctWas') : msg.choice === null ? t('timeUp') : good ? `${t('right')} +${msg.gain}` : t('wrong');
    show(h('div', { class: 'split' },
      h('section', { class: 'side' },
        h('h1', { class: mine && !good ? 'bad' : '' }, verdict),
        h('img', { class: 'verdict-gubby' + (mine && !good ? ' dead' : ''), src: sprite(mine && !good ? 'zombie' : 'front'), alt: '' }),
        mine && h('p', { class: 'mono hint' }, t('correctWas')),
        h('div', { class: 'correct' }, answerBody(msg.answer),
          safeMedia(msg.answer.audio, 'audio') && h('button', { onclick: () => playSound(msg.answer.audio) }, icon('play'), t('playAudio')))),
      h('section', null, scoreList(msg.board),
        host && h('button', { class: 'primary big', onclick: host.next }, t(msg.last ? 'finish' : 'next')))));
  }

  function end({ board }) {
    gubbyRain();
    show(h('div', { class: 'split' },
      h('section', { class: 'side' }, h('h1', null, board[0]?.name || ''), h('p', { class: 'lead' }, t('results')),
        h('img', { class: 'winner', src: 'assets/jolly.webp', alt: 'Gubby' })),
      h('section', null, scoreList(board), h('a', { class: 'button primary', href: './' }, t('again')))));
  }
}

/* ---------- boot ---------- */
function setLang(next) {
  lang = next;
  localStorage.setItem('gq-lang', next);
  document.documentElement.lang = next;
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === next));
}
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang); rerender(); }));
setLang(lang);
home();
