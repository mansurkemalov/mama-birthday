'use strict';

/* =====================================================================
   НАСТРОЙКИ — тексты и подписи можно спокойно менять здесь
   ===================================================================== */

const P = (name) => `photos/${name}.jpg`;
const T = (name) => `photos/thumb/${name}.jpg`; // лёгкие копии для телефона

const DATES = {
  momBirth: '1983-12-11',
  wedding: '2006-09-15',
  mansur: '2007-02-17',
  tomiris: '2011-10-11',
  kamil: '2013-10-25',
};

const CAPTIONS = {
  'wedding': 'Свадьба мамы и папы 💍',
  'dad-mansur': 'Папа и маленький Мансур',
  'dad-mansur-2': 'Папа и сын 💙',
  'dad-tomiris': 'Папа и принцесса Томирис',
  'kamil-tomiris': 'Томирис и Камиль ❄️',
  'all-together': 'Все вместе ❤️',
  'mom-pregnant-kamil': 'Ждём Камиля',
  'mom-kamil': 'Мама и Камиль',
  'mom-tomiris-1': 'Мама и малышка Томирис',
  'mom-tomiris-2': 'Зимняя прогулка',
  'mom-tomiris-3': 'Мама и Томирис 🦌',
  'mom-tomiris-4': 'Мама и доченька Томирис',
  'mom-tomiris-5': 'Наши красавицы',
  'mom-mansur-mika': 'Мама, Мансур и тётя Мика',
  'kids-three': 'Трое из ларца 😄',
  'mansur-mom': 'Мама и первенец Мансур',
  'mansur-tomiris': 'Мансур и Томирис',
  'mansur-2': 'Вкусные времена 🍔',
  'mom-01': 'Праздничная мама 🎄',
  'mom-02': 'Красотка 💋',
  'mom-03': 'Мама — само обаяние ✌️',
  'mom-04': 'Самая любимая улыбка',
  'mom-05': 'Утро с любимой мамой ☕',
  'mom-06': 'Самая уютная',
  'mom-07': 'Наше солнышко ✨',
  'mom-08': 'Мама шалит 😜',
  'mom-09': 'Красивее любых роз 🌹',
  'mom-10': 'Мама в красном ❤️',
  'mom-11': 'Самая нежная 💚',
  'mom-12': 'Мама и ветер 💙',
  'mom-14': 'Солнечная мама ☀️',
  // из старых альбомов
  'parents-young': 'Молодые мама и папа 🚗',
  'parents-sunset': 'Папа и мама на закате 🌅',
  'parents-2019': 'Мама и папа, 2019 🎭',
  'young-family': 'Молодые родители и маленький Мансур ⛰️',
  'young-mom-coffee': 'Молодая мама и чашечка кофе ☕',
  'young-mom-build': 'Мама на стройке — хозяйка будущего дома 🧱',
  'mom-baby-mansur': 'Молодая мама и маленький Мансур',
  'mom-baby-mansur-1': 'Мама и Мансур 💛',
  'mom-baby-mansur-2': 'Мама и малыш Мансур 😆',
  'mom-baby-mansur-3': 'Мамины обнимашки 🤗',
  'mom-mansur-granny': 'Мама, малыш Мансур и бабушка 🍎',
  'mom-mika-young': 'Мама и тётя Мика — неразлучные 💕',
  'mom-mika-sofa': 'Мама и тётя Мика 💬',
  'mom-mika-damir': 'Мама, тётя Мика и малыш Дамир',
  'mika-damir-baby': 'Тётя Мика и малыш Дамир 🧸',
  'mika-damir': 'Тётя Мика и Дамир',
  'mansur-mika': 'Тётя Мика и малыш Мансур 🧡',
  'mansur-mika-damir': 'Мансур, тётя Мика и братишка Дамир',
  'mansur-zulya': 'Мансур и тётя Зуля у ёлки 🎄',
  'kids-small': 'Мансур, Томирис и Камиль — мелкие 😄',
  'mansur-mom-2021': 'Мансур и мама, 2021 — рожки! ✌️',
};

// Фото для числа «43» (мамины)
const MOSAIC = [
  'mom-02', 'mom-07', 'mom-03', 'mom-12', 'mom-14', 'mom-09', 'mom-04', 'mom-tomiris-3',
  'mom-05', 'mom-06', 'mom-08', 'mom-10', 'mom-11', 'mom-01', 'mom-tomiris-1', 'mansur-mom',
  'mom-pregnant-kamil', 'mom-kamil', 'mom-tomiris-5', 'mom-tomiris-2', 'mom-tomiris-4', 'wedding',
  'mom-mansur-mika', 'all-together', 'young-mom-coffee', 'mom-baby-mansur-1', 'young-mom-build', 'mom-baby-mansur',
];

// Лица для планет: откуда вырезать кружок (координаты в пикселях исходного фото)
const ALL = { src: P('all-together'), w: 837, h: 845 };

const MOM = {
  id: 'mom', name: 'Мама', title: 'Зальмира', role: 'Мама, солнце нашей семьи', orbit: '☀️ Центр вселенной',
  face: { src: P('mom-02'), w: 630, h: 855, cx: 300, cy: 375, side: 440 },
  date: '11 декабря 1983', photo: 'mom-07',
  text: 'Самая яркая звезда во всей вселенной. Без тебя ничего бы не вращалось: ни папа, ни мы, ни наш дом. Ты греешь, светишь и всех нас держишь вместе.',
  fact: () => '✨ 43 года сияет',
};

const FAMILY = [
  {
    id: 'dad', name: 'Данияр', role: 'Папа', color: '#8fd0ff', ring: true,
    face: { ...ALL, cx: 508, cy: 462, side: 135 },
    date: 'с 15 сентября 2006', photo: 'wedding', orbit: 'Орбита №1',
    text: 'Самая близкая к солнцу планета — с обручальным кольцом, как у Сатурна 💍 В этом году у вас 20 лет вместе: фарфоровая свадьба!',
    fact: () => `💍 ${yearsWord(fullYears(DATES.wedding))} вместе`,
  },
  {
    id: 'mansur', name: 'Мансур', role: 'Старший сын', color: '#ffb86b',
    face: { ...ALL, cx: 598, cy: 276, side: 128 },
    date: '17 февраля 2007', photo: 'mansur-mom', orbit: 'Орбита №2',
    text: 'Первый спутник. С него ты стала мамой. Это он собрал для тебя весь этот сайт 😉',
    fact: () => `🚀 ${yearsWord(fullYears(DATES.mansur))} на орбите`,
  },
  {
    id: 'tomiris', name: 'Томирис', role: 'Дочка', color: '#ff9bb5',
    face: { ...ALL, cx: 376, cy: 306, side: 116 },
    date: '11 октября 2011', photo: 'mom-tomiris-3', orbit: 'Орбита №3',
    text: 'Самая яркая звёздочка нашей системы. Твоя помощница, подружка и главная модница дома 💫',
    fact: () => `🌟 ${yearsWord(fullYears(DATES.tomiris))} на орбите`,
  },
  {
    id: 'kamil', name: 'Камиль', role: 'Младший сын', color: '#9cf0b5',
    face: { ...ALL, cx: 447, cy: 322, side: 120 },
    date: '25 октября 2013', photo: 'mom-kamil', orbit: 'Орбита №4',
    text: 'Самый маленький спутник — но энергии в нём больше, чем во всей галактике 🚀',
    fact: () => `☄️ ${yearsWord(fullYears(DATES.kamil))} на орбите`,
  },
];

const TIMELINE = [
  {
    year: 2006, date: '15 сентября', title: 'Мама и папа сказали «да»',
    text: 'С этого дня началась наша история. Белое платье, торт с розами и самый счастливый папа на свете.',
    photos: [{ src: 'wedding', cap: 'Свадьба 💍', pos: '50% 30%' }, { src: 'parents-sunset', cap: 'Папа и мама 🌅', pos: '55% 50%' }],
  },
  {
    year: 2007, date: '17 февраля', title: 'Родился Мансур',
    text: 'Ты впервые стала мамой. А папа — самым гордым человеком во всём Казахстане.',
    photos: [{ src: 'young-family', cap: 'Мама, папа и малыш Мансур', pos: '42% 45%' }, { src: 'mom-baby-mansur-1', cap: 'Мама и Мансур 💛', pos: '50% 30%' }],
  },
  {
    year: 2011, date: '11 октября', title: 'Родилась Томирис',
    text: 'В доме появилась принцесса. И, конечно, стало гораздо больше розового 🎀',
    photos: [{ src: 'mom-tomiris-1', cap: 'Мама и Томирис', pos: '55% 45%' }, { src: 'dad-tomiris', cap: 'Папина дочка', pos: '50% 30%' }],
  },
  {
    year: 2013, date: '25 октября', title: 'Родился Камиль',
    text: 'Сначала мы ждали его всей семьёй, а потом нас стало пятеро. Полный комплект!',
    hint: '👆 Нажми маме на животик 🤍',
    photos: [{ src: 'mom-pregnant-kamil', cap: 'Ждём Камиля 🤍', pos: '50% 35%' }, { src: 'kamil-tomiris', cap: 'Томирис и Камиль', pos: '55% 45%' }],
  },
  {
    year: 2026, date: '11 декабря', title: 'Тебе 43!',
    text: '20 лет вместе с папой, трое детей, бабушки, шутки, праздники и бесконечно много любви. И это только начало ✨',
    photos: [{ src: 'all-together', cap: 'Все вместе ❤️', pos: '50% 45%' }, { src: 'mom-tomiris-3', cap: 'Мама и Томирис 🦌', pos: '45% 45%' }],
  },
];

const ALBUM = [
  'all-together', 'wedding', 'parents-sunset', 'mom-02', 'kids-three', 'young-family', 'dad-mansur',
  'mom-baby-mansur-1', 'mom-tomiris-3', 'young-mom-coffee', 'mom-14', 'kamil-tomiris', 'mom-mika-young', 'mom-12',
  'mansur-mom', 'mom-baby-mansur-3', 'parents-young', 'mom-pregnant-kamil', 'mom-03', 'kids-small', 'dad-tomiris',
  'young-mom-build', 'mom-tomiris-1', 'mom-09', 'mom-mansur-granny', 'mansur-tomiris', 'mom-kamil', 'parents-2019',
  'mom-07', 'mom-baby-mansur', 'mom-tomiris-5', 'mom-08', 'mom-mansur-mika', 'mansur-mom-2021', 'mom-01',
  'mom-mika-damir', 'mansur-2', 'mom-04', 'mom-baby-mansur-2', 'mom-tomiris-2', 'mom-mika-sofa', 'mom-10',
  'mansur-mika', 'dad-mansur-2', 'mom-05', 'mansur-zulya', 'mom-tomiris-4', 'mansur-mika-damir', 'mom-06',
  'mika-damir-baby', 'mom-11', 'mika-damir',
];

// размеры фотографий (ширина × высота), чтобы показывать их целиком и без «прыжков»
const DIMS = {
  'all-together': [837, 845], 'dad-mansur-2': [1200, 882], 'dad-mansur': [1107, 955], 'dad-tomiris': [964, 855],
  'kamil-tomiris': [1178, 843], 'kids-three': [1148, 840], 'mansur-2': [1200, 796], 'mansur-mom': [994, 837],
  'mansur-tomiris': [758, 827], 'mom-01': [664, 849], 'mom-02': [630, 855], 'mom-03': [1200, 820], 'mom-04': [1045, 841],
  'mom-05': [659, 761], 'mom-06': [763, 793], 'mom-07': [638, 740], 'mom-08': [932, 828], 'mom-09': [756, 836],
  'mom-10': [729, 982], 'mom-11': [1039, 839], 'mom-12': [1200, 1083], 'mom-14': [981, 817], 'mom-kamil': [1130, 848],
  'mom-mansur-mika': [797, 813], 'mom-pregnant-kamil': [581, 827], 'mom-tomiris-1': [1200, 803], 'mom-tomiris-2': [736, 1037],
  'mom-tomiris-3': [1039, 848], 'mom-tomiris-4': [628, 1059], 'mom-tomiris-5': [827, 945], 'wedding': [920, 1086],
  'parents-young': [805, 808], 'young-mom-coffee': [628, 842], 'young-mom-build': [1076, 842], 'mom-mika-damir': [1174, 823],
  'parents-2019': [1023, 875], 'parents-sunset': [928, 829], 'mika-damir': [987, 848], 'mom-mika-sofa': [1018, 586],
  'mom-mika-young': [916, 823], 'mika-damir-baby': [1057, 821], 'mansur-mom-2021': [1068, 839], 'mom-baby-mansur-2': [760, 957],
  'mom-baby-mansur-3': [1187, 951], 'mom-baby-mansur': [858, 824], 'mom-baby-mansur-1': [805, 1013], 'young-family': [1056, 900],
  'mansur-zulya': [746, 995], 'mansur-mika': [1200, 912], 'mom-mansur-granny': [1200, 887], 'kids-small': [1104, 837],
  'mansur-mika-damir': [759, 792],
};
const PREGNANT = 'mom-pregnant-kamil';

// Плёнка «Маленький Мансур»: две ленты едут навстречу друг другу (pos — что держать в кадре)
const FILM = [
  [
    ['mom-baby-mansur-1', '50% 25%'], ['dad-mansur', '50% 40%'], ['mom-baby-mansur-3', '40% 40%'], ['mom-mansur-granny', '62% 35%'],
    ['mansur-2', '30% 40%'], ['mom-baby-mansur', '50% 30%'], ['mansur-mika', '55% 45%'],
  ],
  [
    ['mom-baby-mansur-2', '50% 30%'], ['mansur-tomiris', '50% 40%'], ['mansur-zulya', '60% 30%'], ['dad-mansur-2', '50% 45%'],
    ['kids-small', '50% 40%'], ['mansur-mom', '50% 40%'], ['mansur-mika-damir', '55% 40%'],
  ],
];

// «Мама и папа молодые»: слайд-шоу под припев (pos — куда смотрит медленный наезд камеры)
const YOUNG = [
  { src: 'wedding', pos: '50% 30%' },
  { src: 'parents-young', pos: '50% 40%' },
  { src: 'parents-sunset', pos: '55% 50%' },
  { src: 'young-family', pos: '45% 40%' },
];
const EASE_OUT = 'cubic-bezier(.16, 1, .3, 1)';

const UNSPLASH = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const WIKI = 'https://upload.wikimedia.org/wikipedia/commons/thumb/';
const PEXELS = (id, w = 1400) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const WISHES = [
  {
    id: 'house', emoji: '🏡', label: 'Мечта №1',
    title: 'Свой красивый дом в Алмате',
    pos: '30% 60%',
    short: 'Двухэтажный, с садом и видом на горы',
    // настоящие дома в Алмате и её предгорьях
    gallery: [
      PEXELS(39579292),
      UNSPLASH('photo-1715534968341-c3dd089f1821'),
      PEXELS(39579291),
    ],
    text: 'Уютный двухэтажный дом в Алмате — как эти, в предгорьях Алатау: с садом, балконом и видом на горы. Внизу — большая кухня для твоих кулинарных шедевров и гостиная, где по вечерам собирается вся семья. Наверху — спальни, и у каждого своя комната (чтобы наконец-то никто не спорил из-за ванной 😄). А во дворе — цветы, качели и место для новой машины. Пусть эта мечта очень скоро станет нашим новым адресом!',
    credit: 'Фото настоящих домов в Алмате: Pexels — Adit Syahfiar; Unsplash',
  },
  {
    id: 'car', emoji: '🚙', label: 'Мечта №2',
    title: 'Kia Sportage 2026',
    pos: '66% 50%',
    short: 'Новенький, блестящий — и только твой',
    gallery: [
      WIKI + '0/03/2025_Kia_Sportage_GT-Line_facelift_front.jpg/1280px-2025_Kia_Sportage_GT-Line_facelift_front.jpg',
      WIKI + '7/72/Kia_Sportage_GT-line_%28V%29_%E2%80%93_f_01062025.jpg/1280px-Kia_Sportage_GT-line_%28V%29_%E2%80%93_f_01062025.jpg',
      WIKI + '2/29/Kia_Sportage_X-Line_NQ5_PE_%2803%29.jpg/1280px-Kia_Sportage_X-Line_NQ5_PE_%2803%29.jpg',
    ],
    text: 'Новенький Kia Sportage 2026 — стильный, надёжный и такой же красивый, как ты. Большой изогнутый экран, тёплые сиденья и руль для алматинской зимы, просторный багажник для поездок всей семьёй на Медеу и Большое Алматинское озеро. Мама за рулём — самая красивая на дороге! ✨',
    credit: 'Фото: Wikimedia Commons — LuvsMG481 (CC BY-SA 4.0), M 93 (CC BY-SA 3.0 DE), Avante2025 (CC BY 4.0)',
  },
  {
    id: 'money', emoji: '💵', label: 'Мечта №3',
    title: 'Много-много долларов',
    pos: '50% 50%',
    short: 'Чтобы хватало на всё — и ещё оставалось',
    gallery: [
      UNSPLASH('photo-1744130400729-c4aee523f490'),
      UNSPLASH('photo-1593672755342-741a7f868732'),
      UNSPLASH('photo-1554768804-50c1e2b50a6e'),
      UNSPLASH('photo-1593672715438-d88a70629abe'),
    ],
    text: 'Пусть долларов будет столько, чтобы никогда о них не думать: на путешествия, подарки, красивые платья и всё, чего захочется. Пусть деньги приходят пачками, а уходят только на радости 😄 И пусть кошелёк всегда будет таким же полным, как твоё сердце — любовью к нам.',
    credit: 'Фото: Unsplash',
  },
  {
    id: 'joy', emoji: '💛', label: 'Мечта №4',
    title: 'Здоровья, счастья и любви',
    short: 'И чтобы мы всегда были рядом',
    pos: '50% 30%',
    gallery: [P('mom-02'), P('mom-14'), P('mom-03'), P('all-together')],
    text: 'Крепкого здоровья, спокойных и счастливых дней, поменьше забот и побольше поводов улыбаться — вот так, как на этих фото. Пусть каждый твой день будет тёплым, а рядом всегда будем мы: папа, Мансур, Томирис и Камиль.',
    credit: '',
  },
];

const LETTER = `Мамочка, с днём рождения! 🎂

Сегодня тебе 43 — а ты всё такая же красивая, как на свадебной фотографии 2006 года. Только теперь вокруг тебя целая вселенная: папа, который уже 20 лет рядом, и мы трое — Мансур, Томирис и Камиль.

Спасибо тебе за всё: за заботу и терпение, за вкусную еду и тёплые объятия, за то, что ты всегда в нас веришь — даже когда мы сами в себя не верим. Ты — сердце нашего дома.

Мы желаем тебе крепкого здоровья, счастья, спокойствия и чтобы все мечты сбывались. Пусть совсем скоро у нас будет свой красивый дом в Алмате с садом и видом на горы, а во дворе — новенький Kia Sportage 2026. И чтобы долларов было столько, что некуда складывать 😉

Мы тебя очень-очень любим! ❤`;

const SIGNATURE = 'Твои Данияр, Мансур,<br>Томирис и Камиль';

const LANTERN_WORDS = ['здоровья', 'счастья', 'любви', 'тепла', 'улыбок', 'удачи', 'путешествий', 'дом в Алмате', 'Kia Sportage', 'радости', 'спокойствия', 'мечты сбываются'];

/* =====================================================================
   Утилиты
   ===================================================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSmall = () => innerWidth <= 760;
const isTouch = matchMedia('(pointer: coarse)').matches;
const ico = (n) => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const buzz = (p) => { try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(p); } catch (e) { /* нет вибрации */ } };

function parseDate(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); }
function fullYears(iso, to = new Date()) {
  const f = parseDate(iso);
  let y = to.getFullYear() - f.getFullYear();
  if (to.getMonth() < f.getMonth() || (to.getMonth() === f.getMonth() && to.getDate() < f.getDate())) y--;
  return y;
}
function daysSince(iso, to = new Date()) { return Math.floor((to - parseDate(iso)) / 86400000); }
function plural(n, forms) {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return forms[2];
  if (b > 1 && b < 5) return forms[1];
  if (b === 1) return forms[0];
  return forms[2];
}
const yearsWord = (n) => `${n} ${plural(n, ['год', 'года', 'лет'])}`;
const fmt = (n) => n.toLocaleString('ru-RU');

// круглая «аватарка» из части фото (в процентах — не зависит от размера)
function setFace(el, f) {
  const sx = f.w / f.side, sy = f.h / f.side;
  const px = (0.5 - f.cx / f.side) / (1 - sx);
  const py = (0.5 - f.cy / f.side) / (1 - sy);
  el.style.backgroundImage = `url("${f.src}")`;
  el.style.backgroundSize = `${sx * 100}% ${sy * 100}%`;
  el.style.backgroundPosition = `${px * 100}% ${py * 100}%`;
}

function img(src, { alt = '', pos, cls = '', lazy = false } = {}) {
  const i = new Image();
  i.src = src; i.alt = alt; i.decoding = 'async';
  if (lazy) i.loading = 'lazy';
  if (pos) i.style.objectPosition = pos;
  if (cls) i.className = cls;
  i.draggable = false;
  i.addEventListener('error', () => i.remove(), { once: true });
  const ok = () => i.classList.add('ok');
  if (i.complete && i.naturalWidth) ok(); else i.addEventListener('load', ok, { once: true });
  return i;
}

/* =====================================================================
   Звёздное небо (с эффектом «прыжка» при переходах)
   ===================================================================== */

const Stars = (() => {
  const c = $('#stars'), ctx = c.getContext('2d');
  let W = 0, H = 0, stars = [], boost = 0, last = performance.now();
  const BASE = reduceMotion ? 0 : 0.0004;

  function spawn(any) {
    return { x: rand(-1, 1), y: rand(-1, 1), z: any ? rand(0.08, 1) : 1, tw: rand(0, 6.28), ts: rand(0.6, 2.4), r: rand(0.4, 1.25), gold: Math.random() < 0.2, px: null, py: null };
  }
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp((W * H) / 4200, 110, 340));
    stars = Array.from({ length: n }, () => spawn(true));
  }
  function frame(t) {
    const dt = Math.min(48, t - last); last = t;
    boost *= Math.pow(0.93, dt / 16);
    const v = (BASE + boost) * (dt / 16);
    const warp = boost > 0.004;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2, s = Math.max(W, H) * 0.5;
    for (const st of stars) {
      st.z -= v;
      const x = cx + (st.x / st.z) * s, y = cy + (st.y / st.z) * s;
      if (st.z <= 0.03 || x < -50 || x > W + 50 || y < -50 || y > H + 50) { Object.assign(st, spawn(false)); continue; }
      const near = 1 - st.z;
      const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.001 * st.ts + st.tw));
      const a = clamp(tw * (0.35 + near * 0.9), 0, 1);
      const col = st.gold ? '255,214,150' : '255,255,255';
      if (warp && st.px !== null) {
        ctx.strokeStyle = `rgba(${col},${a})`;
        ctx.lineWidth = st.r * (0.6 + near * 1.6);
        ctx.beginPath(); ctx.moveTo(st.px, st.py); ctx.lineTo(x, y); ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(${col},${a})`;
        ctx.beginPath(); ctx.arc(x, y, st.r * (0.5 + near * 1.3), 0, 6.283); ctx.fill();
      }
      st.px = x; st.py = y;
    }
    requestAnimationFrame(frame);
  }
  resize();
  requestAnimationFrame(frame);
  return { resize, warp(amount = 0.02) { if (!reduceMotion) boost = Math.max(boost, amount); } };
})();

/* =====================================================================
   Конфетти и салют
   ===================================================================== */

const FX = (() => {
  const c = $('#fx'), ctx = c.getContext('2d');
  let W = 0, H = 0, parts = [], rockets = [], running = false, lastT = 0;
  const COLORS = ['#ffd98a', '#ff8fab', '#fff3dc', '#9fd8ff', '#b8f5c9', '#f6a65a', '#d9a6ff', '#ff5f7e'];

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function kick() { if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(step); } }

  function confetti(x = W / 2, y = H * 0.4, n = 140, power = 1) {
    if (reduceMotion) n = Math.round(n / 3);
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), sp = rand(3, 11) * power;
      parts.push({ k: 'c', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rand(3, 7), w: rand(6, 11), h: rand(3, 6), rot: rand(0, 6.28), vr: rand(-0.3, 0.3), color: pick(COLORS), life: rand(150, 240) });
    }
    kick();
  }
  function rain(n = 160) {
    for (let i = 0; i < n; i++) {
      parts.push({ k: 'c', x: rand(0, W), y: rand(-H * 0.6, -10), vx: rand(-1, 1), vy: rand(1, 4), w: rand(6, 11), h: rand(3, 6), rot: rand(0, 6.28), vr: rand(-0.25, 0.25), color: pick(COLORS), life: rand(220, 320) });
    }
    kick();
  }
  function firework(x = rand(W * 0.2, W * 0.8), y = rand(H * 0.15, H * 0.45)) {
    rockets.push({ x: x + rand(-40, 40), y: H + 10, tx: x, ty: y, color: pick(COLORS), trail: [] });
    kick();
  }
  function explode(x, y, color) {
    const n = reduceMotion ? 30 : 90;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05), sp = rand(1.5, 6.5);
      parts.push({ k: 's', x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rand(55, 95), max: 95, color: Math.random() < 0.25 ? '#fff6e0' : color });
    }
  }
  // k — сколько «кадров по 60 Гц» прошло: на экранах 120 Гц всё летит с той же скоростью, только плавнее
  function step(t) {
    const k = clamp((t - lastT) / 16.667, 0.3, 3); lastT = t;
    const f985 = Math.pow(0.985, k), f965 = Math.pow(0.965, k);
    ctx.clearRect(0, 0, W, H);
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push([r.x, r.y]); if (r.trail.length > 8) r.trail.shift();
      r.x += (r.tx - r.x) * (1 - Math.pow(0.94, k)); r.y += (r.ty - r.y) * (1 - Math.pow(0.925, k));
      ctx.strokeStyle = 'rgba(255,230,180,.7)'; ctx.lineWidth = 2;
      ctx.beginPath(); r.trail.forEach(([tx, ty], k) => (k ? ctx.lineTo(tx, ty) : ctx.moveTo(tx, ty))); ctx.lineTo(r.x, r.y); ctx.stroke();
      if (Math.abs(r.y - r.ty) < 6) { explode(r.x, r.y, r.color); rockets.splice(i, 1); }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.k === 'c') {
        p.vy += 0.16 * k; p.vx *= f985; p.vy *= f985; p.x += p.vx * k; p.y += p.vy * k; p.rot += p.vr * k; p.life -= k;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.rot * 2));
        ctx.globalAlpha = clamp(p.life / 40, 0, 1); ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
        if (p.life <= 0 || p.y > H + 30) parts.splice(i, 1);
      } else {
        p.px = p.x; p.py = p.y; p.vy += 0.05 * k; p.vx *= f965; p.vy *= f965; p.x += p.vx * k; p.y += p.vy * k; p.life -= k;
        ctx.globalAlpha = clamp(p.life / p.max, 0, 1); ctx.strokeStyle = p.color; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.globalAlpha = 1;
        if (p.life <= 0) parts.splice(i, 1);
      }
    }
    ctx.globalAlpha = 1;
    if (parts.length || rockets.length) requestAnimationFrame(step);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }
  resize();
  return { resize, confetti, rain, firework, show(n = 6, every = 380) { for (let i = 0; i < n; i++) setTimeout(() => firework(), i * every); } };
})();

/* =====================================================================
   Музыка
   ===================================================================== */

const Music = (() => {
  const a = $('#song'), btn = $('#music');
  let missing = false, started = false;
  const last = a.querySelector('source:last-of-type');
  const noSong = () => {
    if (missing) return;
    missing = true; btn.hidden = true;
    const hint = $('#intro-hint small'); if (hint) hint.hidden = true; // без песни не обещаем звук
    console.warn('🎵 Песня не найдена. Положи файл в site/music/escape.m4a');
  };
  last.addEventListener('error', noSong);
  // проверяем, лежит ли песня в папке (networkState сразу после загрузки бывает обманчив)
  Promise.all([...a.querySelectorAll('source')].map((s) => fetch(s.getAttribute('src'), { method: 'HEAD', cache: 'no-store' }).then((r) => r.ok, () => null)))
    .then((ok) => { if (ok.every((v) => v === false)) noSong(); });
  let resume = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { resume = !a.paused; if (resume) a.pause(); }
    else if (resume) { resume = false; a.play().catch(() => {}); }
  });
  a.addEventListener('play', () => btn.classList.add('playing'));
  a.addEventListener('pause', () => btn.classList.remove('playing'));

  // Своя версия песни уже сделана тихой. Отрывок с сервера Apple — обычной громкости,
  // поэтому его приглушаем через Web Audio: на iPhone свойство volume не работает.
  const PREVIEW_GAIN = 0.23; // ≈ на 13 дБ тише, как своя фоновая версия
  const isPreview = () => /itunes\.apple\.com/.test(a.currentSrc);
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let actx = null, gain = null;
  function graph() {
    if (actx) return;
    // на старых iPhone Web Audio молчит при беззвучном режиме — там играем напрямую
    if (isIOS && !navigator.audioSession) return;
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
      const AC = window.AudioContext || window.webkitAudioContext;
      actx = new AC();
      gain = actx.createGain(); gain.gain.value = 0;
      actx.createMediaElementSource(a).connect(gain).connect(actx.destination);
    } catch (e) { actx = null; gain = null; }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && actx) actx.resume().catch(() => {}); });

  function fadeTo(target, ms = 1800) {
    if (gain) {
      // громкость ведём через усилитель, сам элемент — на полную
      try { a.volume = 1; } catch (e) { /* iOS */ }
      const g = gain.gain, now = actx.currentTime;
      g.cancelScheduledValues(now); g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(target * (isPreview() ? PREVIEW_GAIN : 1), now + ms / 1000);
      return;
    }
    const from = a.volume, t0 = performance.now();
    const tick = (t) => { const k = clamp((t - t0) / ms, 0, 1); try { a.volume = from + (target - from) * k; } catch (e) { /* iOS */ } if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  function credit() {
    if (!isPreview()) return;
    $('.music-text small', btn).textContent = 'Rupert Holmes · отрывок';
  }
  function start() {
    if (started || missing) return; started = true;
    graph();
    if (actx) actx.resume().catch(() => {});
    try { a.volume = 0; } catch (e) { /* iOS */ }
    const p = a.play();
    if (p && p.then) p.then(() => { btn.hidden = false; credit(); fadeTo(1, 2500); }).catch(() => { if (!missing) btn.hidden = false; });
  }
  btn.addEventListener('click', () => {
    if (a.paused) { holding = false; back = false; if (actx) actx.resume().catch(() => {}); a.play().catch(() => {}); credit(); fadeTo(1, 600); } else a.pause();
  });

  // на страницах со своей песней «Escape» затихает, а потом возвращается
  let holding = false, back = false, holdT = 0;
  function hold() {
    holding = true; clearTimeout(holdT);
    if (!a.paused) { back = true; fadeTo(0, 450); holdT = setTimeout(() => { if (holding) a.pause(); }, 480); }
  }
  function release() {
    if (!holding) return;
    holding = false; clearTimeout(holdT);
    // небольшая задержка: если следующая страница тоже со своей песней, «Escape» не успеет мигнуть
    holdT = setTimeout(() => {
      if (holding || !back) return;
      back = false;
      if (actx) actx.resume().catch(() => {});
      try { if (!gain) a.volume = 0; } catch (e) { /* iOS */ }
      a.play().catch(() => {}); fadeTo(1, 1800);
    }, 150);
  }
  return { start, hold, release };
})();

/* =====================================================================
   Окно (модалка) и лайтбокс
   ===================================================================== */

const Modal = (() => {
  const m = $('#modal'), content = $('.modal-content', m);
  let onClose = null;
  function open(node, cb) {
    content.replaceChildren(node);
    onClose = cb || null;
    m.hidden = false; requestAnimationFrame(() => m.classList.add('show'));
    $('.modal-close', m).focus({ preventScroll: true });
  }
  function close() {
    if (m.hidden) return;
    m.classList.remove('show');
    setTimeout(() => { m.hidden = true; content.replaceChildren(); }, 350);
    if (onClose) { const f = onClose; onClose = null; f(); }
  }
  m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('.modal-close')) close(); });
  // на телефоне окно — «шторка» снизу: тянешь вниз, и она закрывается
  const card = $('.modal-card', m);
  let y0 = null, dy = 0;
  card.addEventListener('touchstart', (e) => { if (card.scrollTop > 0 || !isSmall()) return; y0 = e.touches[0].clientY; dy = 0; card.style.transition = 'none'; }, { passive: true });
  card.addEventListener('touchmove', (e) => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); card.style.transform = `translateY(${dy}px)`; }, { passive: true });
  card.addEventListener('touchend', () => { if (y0 === null) return; y0 = null; card.style.transition = ''; card.style.transform = ''; if (dy > 90) close(); });
  return { open, close, get isOpen() { return !m.hidden; } };
})();

const Lightbox = (() => {
  const lb = $('#lightbox'), fig = $('.lb-fig', lb), cnt = $('.lb-count', lb);
  const prevB = $('.lb-arrow.prev', lb), nextB = $('.lb-arrow.next', lb);
  let list = [], idx = 0, closing = 0, sx = null, moved = false;

  // фото целиком, без обрезки — размер считаем заранее, чтобы ничего не прыгало
  function fitBox(name) {
    const [w, hh] = DIMS[name] || [4, 3];
    const maxW = Math.min(innerWidth - (isSmall() ? 48 : 180), 1000), maxH = innerHeight - (isSmall() ? 196 : 170);
    const s = Math.min(maxW / w, maxH / hh);
    return [Math.round(w * s), Math.round(hh * s)];
  }
  function render(dir = 0) {
    const it = list[idx];
    const ph = h('<div class="lb-ph"></div>');
    const [w, hh] = fitBox(it.src);
    ph.style.width = `${w}px`; ph.style.height = `${hh}px`;
    ph.append(img(P(it.src)));
    if (it.src === PREGNANT) Kamil.attach(ph, { before: close });
    const cap = document.createElement('figcaption'); cap.textContent = it.cap || '';
    fig.replaceChildren(ph, cap);
    const many = list.length > 1;
    prevB.hidden = nextB.hidden = cnt.hidden = !many;
    cnt.textContent = `${idx + 1} / ${list.length}`;
    if (many) [list[(idx + 1) % list.length], list[(idx - 1 + list.length) % list.length]].forEach((n) => { new Image().src = P(n.src); });
    if (dir && !reduceMotion) {
      fig.animate([
        { transform: `translateX(${dir * 90}px) rotate(${dir * 3}deg)`, opacity: 0 },
        { transform: 'rotate(-1deg)', opacity: 1 },
      ], { duration: 480, easing: EASE_OUT });
    }
  }
  function open(items, index = 0, from = null) {
    list = items; idx = index;
    clearTimeout(closing);
    render();
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('show'));
    if (from && !reduceMotion) {
      // фото «вырастает» прямо из того места, где на него нажали
      const a = from.getBoundingClientRect(), b = fig.getBoundingClientRect();
      if (a.width && b.width) {
        fig.animate([
          { transform: `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px, ${a.top + a.height / 2 - (b.top + b.height / 2)}px) scale(${a.width / b.width})`, opacity: 0.5 },
          { transform: 'rotate(-1deg)', opacity: 1 },
        ], { duration: 560, easing: EASE_OUT });
      }
    }
  }
  function close() {
    if (lb.hidden) return;
    lb.classList.remove('show');
    clearTimeout(closing);
    closing = setTimeout(() => { lb.hidden = true; fig.replaceChildren(); }, 340);
  }
  function step(d) {
    if (list.length < 2) return;
    idx = (idx + d + list.length) % list.length;
    render(d);
  }

  // свайп влево-вправо — следующее / предыдущее фото
  lb.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    sx = e.clientX; moved = false;
  });
  lb.addEventListener('pointermove', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 8 && list.length > 1) {
      moved = true;
      fig.style.transition = 'none';
      fig.style.transform = `translateX(${dx}px) rotate(${-1 + dx * 0.02}deg)`;
    }
  });
  const release = (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    fig.style.transition = ''; fig.style.transform = '';
    if (moved && Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
  };
  lb.addEventListener('pointerup', release);
  lb.addEventListener('pointercancel', release);
  lb.addEventListener('click', (e) => {
    const arrow = e.target.closest('.lb-arrow');
    if (arrow) { step(arrow.classList.contains('prev') ? -1 : 1); return; }
    if (e.target.closest('.belly')) return;
    if (moved) { moved = false; return; }
    close();
  });

  return { open, close, step, get isOpen() { return !lb.hidden; } };
})();

/* =====================================================================
   Сюрприз: нажми маме на животик — и появится Камиль
   ===================================================================== */

const Kamil = (() => {
  const layer = $('#kamil'), box = $('#kamil-photos');
  const LIST = [
    { src: 'mom-kamil', cap: 'Мама и Камиль 🤍', pos: '32% 40%' },
    { src: 'kamil-tomiris', cap: 'Камиль и Томирис ❄️', pos: '62% 45%' },
    { src: 'kids-three', cap: 'Мансур, Томирис и Камиль', pos: '60% 45%' },
  ];
  const BELLY = { x: 0.475, y: 0.6 }; // где животик на фото (доли ширины и высоты)
  const TILT = [-7, 6, -3];
  let open = false, fx = 0, fy = 0;

  const cards = LIST.map((it, k) => {
    const wrap = h('<div class="kcard"></div>');
    const f = polaroid(it.src, it.cap, { pos: it.pos, r: TILT[k] });
    wrap.append(f);
    wrap.addEventListener('click', (e) => { e.stopPropagation(); Lightbox.open(LIST, k, $('img', f)); });
    box.append(wrap);
    return wrap;
  });

  // кнопка-«сердечко» поверх животика на фото
  function attach(ph, { before } = {}) {
    const b = h('<button class="belly" aria-label="Нажми маме на животик"><i></i><span>👶</span></button>');
    b.addEventListener('pointerdown', (e) => e.stopPropagation());
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const r = b.getBoundingClientRect();
      if (before) before();
      show(r.left + r.width / 2, r.top + r.height / 2);
    });
    ph.append(b);
    const place = () => {
      const cw = ph.clientWidth, ch = ph.clientHeight;
      if (!cw || !ch) return;
      const [iw, ih] = DIMS[PREGNANT];
      const s = Math.max(cw / iw, ch / ih), dw = iw * s, dh = ih * s;
      const im = $('img', ph);
      const [px, py] = ((im && im.style.objectPosition) || '50% 50%').split(' ').map((v) => (Number.isFinite(parseFloat(v)) ? parseFloat(v) / 100 : 0.5));
      const d = clamp(dw * 0.3, 46, 130);
      b.style.left = `${(cw - dw) * px + BELLY.x * dw}px`;
      b.style.top = `${(ch - dh) * (py ?? 0.5) + BELLY.y * dh}px`;
      b.style.width = b.style.height = `${d}px`;
    };
    place();
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(ph);
    else requestAnimationFrame(place);
  }

  function hearts(x, y) {
    const EM = ['💚', '🤍', '💛', '💚', '👶', '🍼', '✨'];
    for (let i = 0; i < (reduceMotion ? 5 : 18); i++) {
      const s = document.createElement('span');
      s.className = 'kheart'; s.textContent = pick(EM);
      layer.append(s);
      const a = rand(-Math.PI, 0), dist = rand(90, 260);
      s.animate([
        { transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(.2)`, opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: `translate(${x + Math.cos(a) * dist}px, ${y + Math.sin(a) * dist - 60}px) translate(-50%, -50%) scale(${rand(0.8, 1.5)}) rotate(${rand(-30, 30)}deg)`, opacity: 0 },
      ], { duration: rand(1200, 2000), delay: rand(0, 350), easing: EASE_OUT, fill: 'backwards' }).onfinish = () => s.remove();
    }
  }

  function show(x, y) {
    if (open) return; open = true; fx = x; fy = y;
    buzz([35, 110, 35]); // как стук сердечка
    layer.hidden = false;
    requestAnimationFrame(() => layer.classList.add('show'));
    hearts(x, y);
    cards.forEach((c, k) => {
      c.getAnimations().forEach((a) => a.cancel());
      const r = c.getBoundingClientRect();
      c.animate([
        { transform: `translate(${x - (r.left + r.width / 2)}px, ${y - (r.top + r.height / 2)}px) scale(.05)`, opacity: 0 },
        { opacity: 1, offset: 0.25 },
        { transform: 'none', opacity: 1 },
      ], { duration: reduceMotion ? 1 : 1000, delay: reduceMotion ? 0 : 280 + k * 170, easing: 'cubic-bezier(.34, 1.45, .64, 1)', fill: 'backwards' });
    });
  }
  function hide() {
    if (!open) return; open = false;
    layer.classList.remove('show');
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      c.animate([
        { transform: 'none', opacity: 1 },
        { transform: `translate(${fx - (r.left + r.width / 2)}px, ${fy - (r.top + r.height / 2)}px) scale(.05)`, opacity: 0 },
      ], { duration: reduceMotion ? 1 : 480, easing: 'cubic-bezier(.5, 0, .75, 0)', fill: 'forwards' });
    });
    setTimeout(() => { if (!open) layer.hidden = true; }, 500);
  }
  layer.addEventListener('click', hide);
  return { attach, show, hide, get isOpen() { return open; } };
})();

// подсказка внизу экрана (показывается один раз)
const toast = (() => {
  const el = $('#toast'), shown = new Set();
  let t = 0;
  return (text, ms = 4200) => {
    if (shown.has(text)) return; shown.add(text);
    el.textContent = text; el.hidden = false;
    requestAnimationFrame(() => el.classList.add('show'));
    clearTimeout(t); t = setTimeout(() => { el.classList.remove('show'); setTimeout(() => { el.hidden = true; }, 400); }, ms);
  };
})();

function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

// заголовки появляются по словам: каждое слово — в своей обёртке со своей задержкой
(function splitTitles() {
  $$('.scene .title, .scene .big-title, .scene .intro-title').forEach((el) => {
    let i = 0;
    const wrap = (word, gold) => {
      const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--i', i++);
      if (gold) { const g = document.createElement('span'); g.className = 'gold'; g.textContent = word; w.append(g); } else w.textContent = word;
      return w;
    };
    const walk = (node, gold) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => { if (part) frag.append(/\s/.test(part) ? document.createTextNode(part) : wrap(part, gold)); });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') {
        const isGold = n.classList.contains('gold');
        if (isGold) n.classList.remove('gold');
        walk(n, gold || isGold);
      }
    });
    walk(el, false);
    el.classList.remove('rv'); el.classList.add('split');
  });
})();

function polaroid(name, cap, { pos = '50% 35%', r = -3 } = {}) {
  const f = h(`<figure class="polaroid" style="--r:${r}deg"><span class="tape"></span><div class="ph"></div><figcaption></figcaption></figure>`);
  $('.ph', f).append(img(P(name), { pos }));
  $('figcaption', f).textContent = cap;
  return f;
}

/* =====================================================================
   Сцена 0 · Конверт
   ===================================================================== */

const Intro = (() => {
  const env = $('#envelope');
  let opened = false;
  env.addEventListener('click', async () => {
    if (opened) return; opened = true;
    Music.start();
    env.classList.add('open'); buzz(30);
    $('#intro-hint').classList.add('fade');
    await sleep(950);
    const r = env.getBoundingClientRect();
    FX.confetti(r.left + r.width / 2, r.top + r.height * 0.2, 170, 1.1);
    await sleep(1600);
    Nav.go(1);
  });
  // заранее грузим мамины фото, пока конверт закрыт
  MOSAIC.forEach((n) => { const i = new Image(); i.src = T(n); });
  return {};
})();

/* =====================================================================
   Сцена 1 · «Зальмира» — имя выжигается огнём
   ===================================================================== */

const Fire = (() => {
  const scene = $('#s-name'), cv = $('#fire'), ctx = cv.getContext('2d'), again = $('#fire-again');
  const NAME = 'Зальмира';
  const SUB = ['Самая красивая женщина на планете', 'и самая любимая Мама'];
  const NAME_FONT = (s) => `${s}px "Great Vibes", "Marck Script", cursive`;
  const SUB_FONT = (s) => `italic 600 ${s}px "Cormorant Garamond", Georgia, serif`;
  const GLOW = 6, GLOW2 = 18; // во сколько раз уменьшены холсты свечения
  const canvas = () => document.createElement('canvas');
  const g1 = canvas(), g1x = g1.getContext('2d');
  const g2 = canvas(), g2x = g2.getContext('2d');
  const finalCv = canvas(), finalX = finalCv.getContext('2d');
  const finalGlow = canvas(), finalGlowX = finalGlow.getContext('2d');
  const nameGlow = canvas(), nameGlowX = nameGlow.getContext('2d');
  const meter = canvas().getContext('2d');

  // сценарий: искра прилетает → имя загорается → вспышка → разделитель → две строки
  const SPARK_FROM = 0.3, IGNITE = 1.1;
  let W = 0, H = 0, dpr = 1, blocks = [], parts = [], raf = 0, t0 = 0, last = 0, END = 0;
  let running = false, done = false, fontsReady = null;
  let ignited = false, flared = false, FLARE = 0, path = null;
  const light = { x: 0, y: 0, a: 0 };

  // мягкие «капли» света — из них складываются искры, дым и отсвет на фоне
  function sprite(size, stops) {
    const c = canvas(); c.width = c.height = size;
    const g = c.getContext('2d'), gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([o, col]) => gr.addColorStop(o, col));
    g.fillStyle = gr; g.fillRect(0, 0, size, size);
    return c;
  }
  const FLAME = sprite(64, [[0, 'rgba(255,250,228,1)'], [0.16, 'rgba(255,218,130,.95)'], [0.4, 'rgba(255,124,32,.55)'], [0.7, 'rgba(205,44,10,.16)'], [1, 'rgba(120,10,0,0)']]);
  const EMBER = sprite(16, [[0, 'rgba(255,255,235,1)'], [0.35, 'rgba(255,196,96,.8)'], [1, 'rgba(255,90,20,0)']]);
  const SMOKE = sprite(64, [[0, 'rgba(120,100,96,.5)'], [1, 'rgba(50,40,44,0)']]);
  const LIGHT = sprite(256, [[0, 'rgba(255,150,60,.5)'], [0.22, 'rgba(255,112,40,.24)'], [0.55, 'rgba(190,50,12,.08)'], [1, 'rgba(90,10,0,0)']]);

  /* ---------- живое пламя: сетка тепла поднимается вверх и остывает по «шумовой» карте ---------- */
  const F = { cs: 3, gw: 0, gh: 0, y0: 0, heat: null, next: null, cool: null, ch: 128, off: 0, img: null, acc: 0, k: 0.1, cv: canvas() };
  F.x = F.cv.getContext('2d');
  const PAL = new Uint8ClampedArray(256 * 4);
  (() => {
    const st = [[0, 0, 0, 0, 0], [0.1, 60, 6, 0, 60], [0.22, 150, 24, 2, 170], [0.36, 222, 64, 8, 235], [0.52, 255, 120, 24, 255],
      [0.68, 255, 178, 64, 255], [0.84, 255, 226, 150, 255], [1, 255, 250, 230, 255]];
    for (let i = 0; i < 256; i++) {
      const v = i / 255; let k = 0;
      while (k < st.length - 2 && v > st[k + 1][0]) k++;
      const a = st[k], b = st[k + 1], t = (v - a[0]) / (b[0] - a[0]);
      for (let c = 0; c < 4; c++) PAL[i * 4 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * t;
    }
  })();
  function coolMap(gw, ch) {
    let a = new Float32Array(gw * ch), b = new Float32Array(gw * ch);
    for (let i = 0; i < a.length; i++) a[i] = Math.random();
    for (let pass = 0; pass < 4; pass++) {
      for (let y = 0; y < ch; y++) {
        for (let x = 0; x < gw; x++) {
          let s = 0;
          for (let dy = -1; dy <= 1; dy++) {
            const r = ((y + dy + ch) % ch) * gw;
            s += a[r + Math.max(0, x - 1)] + a[r + x] + a[r + Math.min(gw - 1, x + 1)];
          }
          b[y * gw + x] = s / 9;
        }
      }
      [a, b] = [b, a];
    }
    let mn = 1, mx = 0;
    for (let i = 0; i < a.length; i++) { if (a[i] < mn) mn = a[i]; if (a[i] > mx) mx = a[i]; }
    for (let i = 0; i < a.length; i++) { const v = (a[i] - mn) / (mx - mn || 1); a[i] = v * v * v; }
    return a;
  }
  function buildField(y0, y1, nameH) {
    F.cs = W < 600 ? 3 : 4;
    F.gw = Math.ceil(W / F.cs) + 2;
    F.y0 = Math.max(0, Math.floor(y0));
    F.gh = Math.max(8, Math.ceil((Math.min(H, y1) - F.y0) / F.cs) + 2);
    F.heat = new Float32Array(F.gw * F.gh); F.next = new Float32Array(F.gw * F.gh);
    F.cool = coolMap(F.gw, F.ch); F.off = 0; F.acc = 0;
    F.cv.width = F.gw; F.cv.height = F.gh; F.img = F.x.createImageData(F.gw, F.gh);
    F.k = clamp((F.cs * 5.2) / nameH, 0.06, 0.14); // языки пламени — примерно в высоту букв имени
  }
  function heatAt(px, py, v) {
    const i = ((px / F.cs) | 0) + 1, j = ((py - F.y0) / F.cs) | 0;
    if (i < 1 || i >= F.gw - 1 || j < 0 || j >= F.gh - 2) return;
    const k = j * F.gw + i;
    if (F.heat[k] < v) F.heat[k] = v;
  }
  function heatBlob(px, py, rad, v) {
    for (let dy = -rad; dy <= rad; dy += F.cs) {
      for (let dx = -rad; dx <= rad; dx += F.cs) {
        const d = Math.hypot(dx, dy);
        if (d <= rad) heatAt(px + dx, py + dy, v * (1 - d / (rad * 1.5)));
      }
    }
  }
  function stepField() {
    const { gw, gh, cool, ch } = F, h = F.heat, n = F.next;
    F.off = (F.off + 1) % ch;
    for (let y = 0; y < gh - 2; y++) {
      // языки слегка покачиваются: каждая строка берёт тепло чуть левее или правее
      const sw = Math.round(Math.sin(y * 0.19 + F.off * 0.11) * 0.75 + Math.sin(y * 0.07 - F.off * 0.05) * 0.4);
      const r = y * gw, r1 = r + gw + sw, r2 = r1 + gw, cr = ((y + F.off) % ch) * gw;
      const x0 = Math.max(1, 1 - sw), x1 = Math.min(gw - 1, gw - 1 - sw);
      for (let x = 1; x < x0; x++) n[r + x] = 0;
      for (let x = x0; x < x1; x++) {
        const v = (h[r1 + x - 1] + h[r1 + x + 1] + h[r1 + x] + h[r2 + x]) * 0.25 - cool[cr + x] * F.k;
        n[r + x] = v > 0 ? v : 0;
      }
      for (let x = x1; x < gw - 1; x++) n[r + x] = 0;
    }
    for (let i = (gh - 2) * gw; i < gw * gh; i++) n[i] = h[i] * 0.7;
    F.heat = n; F.next = h;
  }
  function drawField(alpha) {
    const d = F.img.data, h = F.heat;
    let any = false;
    for (let i = 0, j = 0; i < h.length; i++, j += 4) {
      const v = h[i];
      if (v < 0.02) { d[j + 3] = 0; continue; }
      any = true;
      const k = (v >= 1 ? 255 : (v * 255) | 0) * 4;
      d[j] = PAL[k]; d[j + 1] = PAL[k + 1]; d[j + 2] = PAL[k + 2]; d[j + 3] = PAL[k + 3];
    }
    if (!any) return;
    F.x.putImageData(F.img, 0, 0);
    ctx.globalAlpha = alpha;
    ctx.drawImage(F.cv, -F.cs, F.y0, F.gw * F.cs, F.gh * F.cs);
    ctx.globalAlpha = 1;
    g1x.drawImage(F.cv, -F.cs / GLOW, F.y0 / GLOW, (F.gw * F.cs) / GLOW, (F.gh * F.cs) / GLOW);
  }

  /* ---------- надписи ---------- */
  const offscreen = (w, h) => { const c = canvas(); c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr); return c; };

  // блок = кусочек, который выжигается: имя, завиток-разделитель (из центра в стороны), строки подписи
  function makeBlock({ w, h, paint, ...opts }) {
    const gold = offscreen(w, h), mask = offscreen(w, h), heat = offscreen(w, h);
    const gx = gold.getContext('2d'), mx = mask.getContext('2d');
    gx.scale(dpr, dpr); mx.scale(dpr, dpr);
    paint(gx, 'gold'); paint(mx, 'mask');
    // точки букв, из которых рвётся огонь, и «верхушки» букв — для языков пламени в спокойной фазе
    const pts = [], tops = [], step = Math.max(1, Math.round((h < 30 ? 1.5 : 2.5) * dpr));
    const data = mx.getImageData(0, 0, mask.width, mask.height).data, MW = mask.width;
    for (let y = 0; y < mask.height; y += step) {
      for (let x = 0; x < MW; x += step) {
        if (data[(y * MW + x) * 4 + 3] <= 140) continue;
        const p = { x: x / dpr, y: y / dpr };
        pts.push(p);
        const above = y - step * 2;
        if (above < 0 || data[(above * MW + x) * 4 + 3] < 80) tops.push(p);
      }
    }
    pts.sort((a, b) => a.x - b.x); tops.sort((a, b) => a.x - b.x);
    const Z = clamp(h * 0.9, 26, 110);
    return {
      w, h, x: 0, y: 0, gold, mask, heat, hx: heat.getContext('2d'),
      pts, xs: Float32Array.from(pts, (p) => p.x), tops, txs: Float32Array.from(tops, (p) => p.x),
      Z, A: clamp(h * 0.05, 2, 7), I: 1, center: false, ...opts,
    };
  }

  // металлическое золото с тёмной «опалённой» тенью
  function goldFill(g, y0, y1) {
    const gr = g.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, '#fff6dc'); gr.addColorStop(0.3, '#ffd889'); gr.addColorStop(0.56, '#f0a646');
    gr.addColorStop(0.8, '#c4692a'); gr.addColorStop(1, '#ffd58a');
    return gr;
  }
  function textBlock(text, font, size, opts) {
    meter.font = font(size);
    const m = meter.measureText(text);
    const asc = m.actualBoundingBoxAscent || size * 0.8, desc = m.actualBoundingBoxDescent || size * 0.25;
    const left = m.actualBoundingBoxLeft || 0, right = m.actualBoundingBoxRight || m.width;
    const pad = Math.ceil(size * 0.14) + 4;
    const w = Math.ceil(left + right + pad * 2), h = Math.ceil(asc + desc + pad * 2);
    const bx = pad + left, by = pad + asc;
    return makeBlock({
      w, h, ...opts,
      paint(g, kind) {
        g.font = font(size); g.textBaseline = 'alphabetic';
        if (kind === 'mask') { g.fillStyle = '#fff'; g.fillText(text, bx, by); return; }
        const fill = goldFill(g, by - asc, by + desc);
        // мягкая опалённая тень под буквами
        g.save();
        g.shadowColor = 'rgba(60, 8, 0, .95)'; g.shadowBlur = size * 0.09 * dpr; g.shadowOffsetY = size * 0.035 * dpr;
        g.fillStyle = fill; g.fillText(text, bx, by);
        g.restore();
        // тонкий тёмный кант — буквы чётче на фоне огня
        g.lineWidth = Math.max(0.7, size * 0.016); g.strokeStyle = 'rgba(96, 34, 0, .7)'; g.lineJoin = 'round';
        g.strokeText(text, bx, by);
        g.fillStyle = fill; g.fillText(text, bx, by);
        // блик сверху и тёплый рефлекс снизу — как у настоящего металла
        g.save(); g.globalCompositeOperation = 'source-atop';
        const hl = g.createLinearGradient(0, by - asc, 0, by + desc);
        hl.addColorStop(0, 'rgba(255,255,255,.5)'); hl.addColorStop(0.42, 'rgba(255,255,255,0)');
        hl.addColorStop(0.8, 'rgba(255,190,110,0)'); hl.addColorStop(1, 'rgba(255,214,150,.3)');
        g.fillStyle = hl; g.fillRect(0, 0, w, h);
        g.restore();
      },
    });
  }
  function dividerBlock(width, opts) {
    const h = 18, cy = h / 2;
    return makeBlock({
      w: width, h, center: true, ...opts,
      paint(g, kind) {
        const line = g.createLinearGradient(0, 0, width, 0);
        const c = kind === 'mask' ? '255,255,255' : '243,199,123';
        line.addColorStop(0, `rgba(${c},0)`); line.addColorStop(0.5, `rgba(${c},1)`); line.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = line; g.fillRect(4, cy - 0.75, width - 8, 1.5);
        g.fillStyle = kind === 'mask' ? '#fff' : goldFill(g, cy - 6, cy + 6);
        g.beginPath(); g.moveTo(width / 2, cy - 6); g.lineTo(width / 2 + 6, cy); g.lineTo(width / 2, cy + 6); g.lineTo(width / 2 - 6, cy); g.closePath(); g.fill();
        [-1, 1].forEach((s) => { g.beginPath(); g.arc(width / 2 + s * 15, cy, 2, 0, Math.PI * 2); g.fill(); });
      },
    });
  }

  function build() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    if (!W || !H) return false;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const cs = getComputedStyle(scene);
    const top = parseFloat(cs.paddingTop) || 60, bottom = parseFloat(cs.paddingBottom) || 90;
    const maxW = W * (isSmall() ? 0.9 : 0.8);

    meter.font = NAME_FONT(100);
    const nameS = Math.floor(clamp(Math.min(maxW / (meter.measureText(NAME).width / 100), (H - top - bottom) * 0.3), 54, 210));
    meter.font = SUB_FONT(100);
    const subS = Math.floor(clamp(maxW / (meter.measureText(SUB[0]).width / 100), 16, 40));

    const nameEnd = IGNITE + 2.9;
    blocks = [
      textBlock(NAME, NAME_FONT, nameS, { start: IGNITE, dur: 2.9, rate: 45, I: 1 }),
      dividerBlock(Math.min(W * 0.56, 300), { start: nameEnd + 0.2, dur: 0.75, rate: 14, I: 0.7 }),
      textBlock(SUB[0], SUB_FONT, subS, { start: nameEnd + 0.6, dur: 2.1, rate: 22, I: 0.74 }),
      textBlock(SUB[1], SUB_FONT, Math.round(subS * 1.14), { start: nameEnd + 2.55, dur: 1.6, rate: 24, I: 0.78 }),
    ];
    // складываем блоки столбиком по центру свободной области
    const [nm, dv, s1, s2] = blocks;
    const gaps = [-nameS * 0.06, subS * 0.1, -subS * 0.25];
    const total = nm.h + dv.h + s1.h + s2.h + gaps[0] + gaps[1] + gaps[2];
    let y = top + (H - top - bottom - total) / 2 - H * 0.02;
    blocks.forEach((b, i) => { b.x = (W - b.w) / 2; b.y = y; y += b.h + (gaps[i] || 0); });
    again.style.top = `${Math.min(s2.y + s2.h + 26, H - bottom - 40)}px`;
    END = Math.max(...blocks.map((b) => b.start + b.dur)) + 1.1;

    // искра летит снизу слева и поджигает первую букву
    const first = nm.pts.filter((p) => p.x < nm.pts[0].x + nm.Z * 0.2);
    const sx = nm.x + nm.pts[0].x + 2, sy = nm.y + first.reduce((s, p) => s + p.y, 0) / (first.length || 1);
    const fromY = Math.min(H - bottom * 0.5, sy + H * 0.42);
    path = { x0: W * 0.46, y0: fromY, cx: Math.max(W * 0.04, sx - W * 0.1), cy: fromY - (fromY - sy) * 0.35, x1: sx, y1: sy };

    // пламя живёт в полосе от «над именем» до низа подписи
    buildField(nm.y - nm.h * 1.25, s2.y + s2.h + 8, nm.h);

    // итоговая надпись одним слоем (без имени — оно рисуется отдельно, «живым» золотом) + свечения
    finalCv.width = cv.width; finalCv.height = cv.height;
    finalX.setTransform(1, 0, 0, 1, 0, 0); finalX.clearRect(0, 0, finalCv.width, finalCv.height);
    blocks.slice(1).forEach((b) => finalX.drawImage(b.gold, b.x * dpr, b.y * dpr));
    g1.width = finalGlow.width = nameGlow.width = Math.ceil(W / GLOW);
    g1.height = finalGlow.height = nameGlow.height = Math.ceil(H / GLOW);
    g2.width = Math.ceil(W / GLOW2); g2.height = Math.ceil(H / GLOW2);
    nameGlowX.clearRect(0, 0, nameGlow.width, nameGlow.height);
    nameGlowX.drawImage(nm.gold, nm.x / GLOW, nm.y / GLOW, nm.w / GLOW, nm.h / GLOW);
    finalGlowX.clearRect(0, 0, finalGlow.width, finalGlow.height);
    finalGlowX.drawImage(finalCv, 0, 0, finalGlow.width, finalGlow.height);
    finalGlowX.drawImage(nameGlow, 0, 0);
    return true;
  }

  const easeInOut = (p) => -(Math.cos(Math.PI * p) - 1) / 2;
  // фронты огня: [координата, направление]; разделитель горит из центра в обе стороны
  function fronts(b, T) {
    const q = clamp((T - b.start) / b.dur, 0, 1), p = q * 0.45 + easeInOut(q) * 0.55;
    if (b.center) { const d = -b.Z * 0.2 + p * (b.w / 2 + b.Z * 1.8); return [[b.w / 2 + d, 1], [b.w / 2 - d, -1]]; }
    return [[-b.Z * 0.15 + p * (b.w + b.Z * 1.75), 1]];
  }
  const burnt = (b, T) => T >= b.start + b.dur;
  function lowerBound(xs, v) { let lo = 0, hi = xs.length; while (lo < hi) { const m = (lo + hi) >> 1; if (xs[m] < v) lo = m + 1; else hi = m; } return lo; }

  // раскалённая полоса у фронта: позади остывает в золото, на самом краю — белый жар, впереди — тёмно-красное тление
  const HEAT_STOPS = [[0, 'rgba(255,60,0,0)'], [0.34, 'rgba(255,96,20,.35)'], [0.6, 'rgba(255,170,70,.8)'], [0.74, 'rgba(255,236,180,1)'],
    [0.78, 'rgba(255,255,245,1)'], [0.83, 'rgba(255,120,30,.75)'], [1, 'rgba(110,14,0,0)']];
  function paintHeat(b, list) {
    const g = b.hx, Z = b.Z;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, b.heat.width, b.heat.height);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    list.forEach(([f, dir]) => {
      const x0 = f - dir * Z * 1.6, x1 = f + dir * Z * 0.45;
      const gr = g.createLinearGradient(x0, 0, x1, 0);
      HEAT_STOPS.forEach(([o, c]) => gr.addColorStop(o, c));
      g.fillStyle = gr; g.fillRect(Math.min(x0, x1), 0, Math.abs(x1 - x0), b.h);
    });
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in';
    g.drawImage(b.mask, 0, 0);
  }
  // «расплавленное» золото: медленные тёплые волны и редкий яркий блик по готовому имени
  function paintMolten(b, T, shineX) {
    const g = b.hx, bw = b.h * 0.9, span = b.w + bw * 2;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, b.heat.width, b.heat.height);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let k = 0; k < 2; k++) {
      const x = ((T * 38 + k * span / 2) % span) - bw;
      const gr = g.createLinearGradient(x - bw, 0, x + bw, 0);
      gr.addColorStop(0, 'rgba(255,160,70,0)'); gr.addColorStop(0.5, 'rgba(255,186,100,.3)'); gr.addColorStop(1, 'rgba(255,160,70,0)');
      g.fillStyle = gr; g.fillRect(x - bw, 0, bw * 2, b.h);
    }
    if (shineX !== null) {
      const sw = b.h * 0.55, gr = g.createLinearGradient(shineX - sw, 0, shineX + sw, 0);
      gr.addColorStop(0, 'rgba(255,240,200,0)'); gr.addColorStop(0.5, 'rgba(255,250,232,.85)'); gr.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = gr; g.fillRect(shineX - sw, 0, sw * 2, b.h);
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in';
    g.drawImage(b.mask, 0, 0);
  }

  /* ---------- частицы: языки-капли, искры-штрихи, дым ---------- */
  function spawn(kind, x, y, s = 1) {
    if (parts.length > 650) return;
    if (kind === 'flame') parts.push({ k: 0, x: x + rand(-2, 2), y, vx: rand(-14, 14), vy: rand(-90, -30) * s, life: 0, max: rand(0.4, 0.9), r: rand(7, 14) * s, ph: rand(0, 6.28) });
    else if (kind === 'ember') parts.push({ k: 1, x, y, vx: rand(-40, 40), vy: rand(-170, -50) * s, life: 0, max: rand(0.9, 2.4), r: rand(0.9, 2) * Math.min(1.3, s), ph: rand(0, 6.28) });
    else if (kind === 'dust') parts.push({ k: 1, x, y, vx: rand(-25, 25), vy: rand(-45, 15), life: 0, max: rand(0.5, 1.2), r: rand(0.8, 1.6), ph: rand(0, 6.28) });
    else parts.push({ k: 2, x, y, vx: rand(-8, 8), vy: rand(-38, -20), life: 0, max: rand(2, 3.4), r: rand(12, 20) * s, ph: rand(0, 6.28) });
  }
  function stepParts(dt, T) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life += dt;
      if (p.life >= p.max) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
      if (p.k === 0) { p.vy -= 60 * dt; p.vx += Math.sin(T * 9 + p.ph) * 40 * dt; }
      else if (p.k === 1) { p.vy -= 14 * dt; p.vx += Math.sin(T * 3 + p.ph) * 30 * dt; p.vx *= 1 - 0.7 * dt; p.vy *= 1 - 0.25 * dt; }
      else { p.r += 15 * dt; p.vx += Math.sin(T * 1.3 + p.ph) * 7 * dt; }
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
  }
  const EMBER_COL = ['#fff4d2', '#ffd27a', '#ffa040', '#ff6a1c', '#d8380c'];
  function drawParts(kind) {
    if (kind === 1) { ctx.lineCap = 'round'; }
    for (const p of parts) {
      if (p.k !== kind) continue;
      const a = p.life / p.max;
      if (kind === 0) {
        const r = p.r * (0.55 + Math.sin(Math.PI * Math.min(1, a * 1.3)) * 0.7) * (1 - a * 0.4);
        ctx.globalAlpha = (1 - a) * 0.7;
        ctx.drawImage(FLAME, p.x - r, p.y - r * 1.35, r * 2, r * 2.7);
      } else if (kind === 1) {
        // искра — светящийся штрих вдоль движения, остывает от белого к красному
        const al = (1 - a) * (0.7 + 0.3 * Math.sin(p.life * 26 + p.ph));
        ctx.globalAlpha = al;
        ctx.strokeStyle = EMBER_COL[Math.min(4, (a * 5) | 0)];
        ctx.lineWidth = p.r * 0.7;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.028, p.y - p.vy * 0.028); ctx.stroke();
        const r = p.r * 3;
        ctx.globalAlpha = al * 0.85;
        ctx.drawImage(EMBER, p.x - r, p.y - r, r * 2, r * 2);
      } else {
        ctx.globalAlpha = Math.sin(Math.PI * a) * 0.2;
        ctx.drawImage(SMOKE, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
    }
    ctx.globalAlpha = 1;
  }

  // свечение: уменьшаем раскалённые слои и растягиваем обратно — получается мягкий ореол
  function bloom(alpha) {
    g2x.clearRect(0, 0, g2.width, g2.height);
    g2x.drawImage(g1, 0, 0, g2.width, g2.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha; ctx.drawImage(g1, 0, 0, W, H);
    ctx.globalAlpha = Math.min(1, alpha * 1.1); ctx.drawImage(g2, 0, 0, W, H);
    ctx.globalAlpha = 1;
  }

  /* ---------- что подбрасывает тепло в пламя ---------- */
  function sparkAt(T) {
    const p = clamp((T - SPARK_FROM) / (IGNITE - SPARK_FROM), 0, 1), e = 1 - Math.pow(1 - p, 2.2), u = 1 - e;
    return { x: u * u * path.x0 + 2 * u * e * path.cx + e * e * path.x1, y: u * u * path.y0 + 2 * u * e * path.cy + e * e * path.y1, p };
  }
  function feed(T) {
    const nm = blocks[0];
    // искра оставляет огненный след
    if (T >= SPARK_FROM && T < IGNITE) { const s = sparkAt(T); heatBlob(s.x, s.y, 5, 0.85); }
    blocks.forEach((b) => {
      if (T < b.start || T > b.start + b.dur + 1.2) return;
      for (const [f, dir] of fronts(b, T)) {
        const Z = b.Z;
        // у самого фронта буквы раскалены добела
        let lo = lowerBound(b.xs, dir > 0 ? f - Z * 0.25 : f), hi = lowerBound(b.xs, dir > 0 ? f : f + Z * 0.25);
        for (let k = lo; k < hi; k++) if (Math.random() < 0.5) { const p = b.pts[k]; heatAt(b.x + p.x, b.y + p.y, b.I * rand(0.7, 0.98)); }
        // позади фронта буквы ещё догорают, понемногу затихая
        lo = lowerBound(b.xs, dir > 0 ? f - Z * 1.7 : f + Z * 0.25); hi = lowerBound(b.xs, dir > 0 ? f - Z * 0.25 : f + Z * 1.7);
        for (let k = lo; k < hi; k++) {
          if (Math.random() > 0.06) continue;
          const p = b.pts[k], fade = 1 - Math.abs(f - p.x) / (Z * 1.7);
          heatAt(b.x + p.x, b.y + p.y, b.I * fade * rand(0.45, 0.85));
        }
      }
    });
    // имя догорело — по всем буквам пробегает пламя
    if (flared && T - FLARE < 0.5) {
      const k = 1 - (T - FLARE) / 0.5;
      for (const p of nm.tops) if (Math.random() < 0.3) heatAt(nm.x + p.x, nm.y + p.y, rand(0.5, 0.9) * k);
    }
    // спокойная фаза: редкие язычки над именем и огненная волна вместе с бликом
    if (T >= END - 0.6 && nm.tops.length) {
      for (let i = 0; i < 2; i++) {
        if (Math.random() < 0.5) { const p = nm.tops[(Math.random() * nm.tops.length) | 0]; heatAt(nm.x + p.x, nm.y + p.y, rand(0.3, 0.6)); }
      }
      const sx = shineX(T);
      if (sx !== null) {
        const lo = lowerBound(nm.txs, sx - 12), hi = lowerBound(nm.txs, sx + 12);
        for (let k = lo; k < hi; k++) if (Math.random() < 0.5) { const p = nm.tops[k]; heatAt(nm.x + p.x, nm.y + p.y, rand(0.45, 0.7)); }
      }
    }
  }
  const SHINE_EVERY = 7, SHINE_DUR = 1.9;
  function shineX(T) {
    if (T < END + 0.8) return null;
    const nm = blocks[0], cyc = (T - END - 0.8) % SHINE_EVERY, bw = nm.h * 0.55;
    return cyc < SHINE_DUR ? -bw + (cyc / SHINE_DUR) * (nm.w + bw * 2) : null;
  }

  /* ---------- кадр ---------- */
  function events(T) {
    const nm = blocks[0];
    if (!ignited && T >= IGNITE) {
      ignited = true;
      heatBlob(path.x1, path.y1, 16, 1);
      for (let i = 0; i < 34; i++) spawn('ember', path.x1, path.y1, 1.2);
      light.a += 0.5; buzz(12);
    }
    if (!flared && burnt(nm, T)) {
      flared = true; FLARE = T;
      for (let i = 0; i < 46; i++) { const p = nm.tops[(Math.random() * nm.tops.length) | 0]; if (p) spawn('ember', nm.x + p.x, nm.y + p.y, 1.25); }
      light.a += 0.45;
    }
  }
  function moveLight(T, dt) {
    const nm = blocks[0];
    let tx = nm.x + nm.w / 2, ty = nm.y + nm.h * 0.55, ta = 0.3 + 0.07 * Math.sin(T * 1.6);
    if (T < IGNITE) { const s = sparkAt(T); tx = s.x; ty = s.y; ta = T > SPARK_FROM ? 0.45 : 0; }
    else if (T < END - 0.8) {
      const b = [...blocks].reverse().find((k) => T >= k.start) || nm;
      const [[f]] = fronts(b, T);
      tx = b.x + clamp(f, 0, b.w); ty = b.y + b.h * 0.5; ta = b === nm ? 0.95 : 0.6;
    }
    if (flared) ta += Math.max(0, 1 - (T - FLARE) / 1.2) * 0.5;
    const k = Math.min(1, dt * 5);
    light.x += (tx - light.x) * k; light.y += (ty - light.y) * k; light.a += (ta - light.a) * Math.min(1, dt * 3);
    const R = Math.max(W, H) * 0.5;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = clamp(light.a, 0, 1.4) * 0.8;
    ctx.drawImage(LIGHT, light.x - R, light.y - R * 0.75, R * 2, R * 1.5);
    ctx.globalAlpha = 1;
  }
  function drawText(T) {
    ctx.globalCompositeOperation = 'source-over';
    if (T >= END) { ctx.drawImage(finalCv, 0, 0, W, H); return; }
    blocks.forEach((b) => {
      if (T < b.start) return;
      const list = fronts(b, T);
      if (burnt(b, T) && (b.center ? list[0][0] >= b.w + b.A : list[0][0] >= b.w + b.A * 2)) { ctx.drawImage(b.gold, b.x, b.y, b.w, b.h); return; }
      ctx.save(); ctx.translate(b.x, b.y);
      ctx.beginPath();
      if (b.center) {
        const r = list[0][0], l = list[1][0];
        ctx.rect(l, -2, Math.max(0, r - l), b.h + 4);
      } else {
        // край чуть «плавает», как настоящее пламя
        const f = list[0][0];
        ctx.moveTo(-10, -2);
        for (let y = -2; y <= b.h + 2; y += 5) ctx.lineTo(f + b.A * (Math.sin(y * 0.11 + T * 7) * 0.6 + Math.sin(y * 0.29 - T * 11) * 0.4), y);
        ctx.lineTo(-10, b.h + 2); ctx.closePath();
      }
      ctx.clip();
      ctx.drawImage(b.gold, 0, 0, b.w, b.h);
      ctx.restore();
    });
  }
  function drawHeat(T, dt) {
    ctx.globalCompositeOperation = 'lighter';
    blocks.forEach((b) => {
      if (T < b.start) return;
      const list = fronts(b, T);
      if (list.every(([f, dir]) => (dir > 0 ? f - b.Z * 1.6 >= b.w - 1 : f + b.Z * 1.6 <= 1))) return; // уже остыл
      paintHeat(b, list);
      ctx.drawImage(b.heat, b.x, b.y, b.w, b.h);
      g1x.drawImage(b.heat, b.x / GLOW, b.y / GLOW, b.w / GLOW, b.h / GLOW);
      // яркие капли огня и искры прямо у фронта
      if (burnt(b, T) || !b.pts.length) return;
      const s = clamp(b.h / 120, 0.55, 1.5);
      for (const [f, dir] of list) {
        const lo = lowerBound(b.xs, dir > 0 ? f - b.Z * 0.22 : f - 2), hi = lowerBound(b.xs, dir > 0 ? f + 2 : f + b.Z * 0.22);
        if (hi <= lo) continue;
        let n = b.rate * dt;
        while (n > 0) {
          if (n >= 1 || Math.random() < n) {
            const p = b.pts[lo + ((Math.random() * (hi - lo)) | 0)];
            spawn('flame', b.x + p.x, b.y + p.y, s);
            if (Math.random() < 0.7) spawn('ember', b.x + p.x, b.y + p.y, s);
            if (Math.random() < 0.12) spawn('smoke', b.x + p.x, b.y + p.y - b.Z * 0.5, s);
          }
          n -= 1;
        }
      }
    });
  }
  function drawSpark(T, dt) {
    if (T < SPARK_FROM || T > IGNITE) return;
    const s = sparkAt(T);
    for (let n = 110 * dt; n > 0; n--) if (n >= 1 || Math.random() < n) spawn('dust', s.x + rand(-2, 2), s.y + rand(-2, 2));
    ctx.globalCompositeOperation = 'lighter';
    const fl = 0.85 + Math.random() * 0.3;
    ctx.globalAlpha = 0.9; ctx.drawImage(EMBER, s.x - 26 * fl, s.y - 26 * fl, 52 * fl, 52 * fl);
    ctx.globalAlpha = 1; ctx.drawImage(FLAME, s.x - 9, s.y - 9, 18, 18);
    g1x.drawImage(EMBER, (s.x - 20) / GLOW, (s.y - 20) / GLOW, 40 / GLOW, 40 / GLOW);
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    const T = (now - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    g1x.clearRect(0, 0, g1.width, g1.height);
    events(T);
    stepParts(dt, T);
    // пламя считаем 60 раз в секунду при любой частоте экрана
    F.acc = Math.min(F.acc + dt, 3 / 60);
    while (F.acc >= 1 / 60) { F.acc -= 1 / 60; stepField(); if (!reduceMotion) feed(T); }

    moveLight(T, dt);
    drawText(T);
    ctx.globalCompositeOperation = 'source-over';
    drawParts(2);
    if (T >= END) {
      // готовое имя: живое золото, дыхание тепла, волна огня с бликом
      const nm = blocks[0];
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(nm.gold, nm.x, nm.y, nm.w, nm.h);
      ctx.globalCompositeOperation = 'lighter';
      paintMolten(nm, T, shineX(T));
      ctx.drawImage(nm.heat, nm.x, nm.y, nm.w, nm.h);
      ctx.globalAlpha = 0.3 + 0.14 * Math.sin(T * 1.7);
      ctx.drawImage(finalGlow, 0, 0, W, H);
      ctx.globalAlpha = 1;
    } else {
      drawHeat(T, dt);
    }
    ctx.globalCompositeOperation = 'lighter';
    drawField(T >= END ? 0.85 : 1);
    if (flared && T - FLARE < 1.1) {
      // вспышка: имя на миг раскаляется целиком
      const e = Math.sin(Math.PI * Math.min(1, (T - FLARE) / 1.1));
      ctx.globalAlpha = e * 0.45; ctx.drawImage(blocks[0].gold, blocks[0].x, blocks[0].y, blocks[0].w, blocks[0].h);
      ctx.globalAlpha = e; ctx.drawImage(nameGlow, 0, 0, W, H);
      g1x.globalAlpha = e * 0.6; g1x.drawImage(nameGlow, 0, 0); g1x.globalAlpha = 1;
      ctx.globalAlpha = 1;
    }
    drawSpark(T, dt);
    bloom(T >= END ? 0.6 : 0.95);
    ctx.globalCompositeOperation = 'lighter';
    drawParts(0); drawParts(1);
    // в спокойной фазе от букв изредка поднимаются искорки
    if (T >= END && Math.random() < dt * 4) {
      const b = blocks[Math.random() < 0.6 ? 0 : 2 + ((Math.random() * 2) | 0)];
      const p = b.tops[(Math.random() * b.tops.length) | 0];
      if (p) spawn('ember', b.x + p.x, b.y + p.y, 0.55);
    }
    ctx.globalCompositeOperation = 'source-over';
    if (!done && T >= END) finish();
    raf = requestAnimationFrame(frame);
  }
  function finish() {
    done = true;
    again.hidden = false; requestAnimationFrame(() => again.classList.add('show'));
    Nav.done('s-name');
    if (isTouch) toast('👈 Листай свайпом или жми «Дальше»');
  }

  function play() {
    if (!build()) return;
    cancelAnimationFrame(raf);
    parts = []; done = false; ignited = false; flared = false;
    light.x = path.x0; light.y = path.y0; light.a = 0;
    again.classList.remove('show'); again.hidden = true;
    t0 = last = performance.now();
    if (reduceMotion) { t0 -= (END + 0.1) * 1000; ignited = flared = true; FLARE = -9; } // без анимаций — сразу готовая надпись
    raf = requestAnimationFrame(frame);
  }
  async function enter() {
    running = true;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    // ждём красивые шрифты (с кириллицей), но не дольше 2.5 секунды
    fontsReady = fontsReady || Promise.race([
      Promise.all([document.fonts.load(NAME_FONT(80), NAME), document.fonts.load(SUB_FONT(30), SUB.join(' '))]).catch(() => {}),
      sleep(2500),
    ]);
    await fontsReady;
    if (running) play();
  }
  function leave() { running = false; cancelAnimationFrame(raf); }
  function resize() {
    if (!running) return;
    const T = (performance.now() - t0) / 1000;
    if (!build()) return;
    if (T >= END) parts = [];
  }

  again.addEventListener('click', (e) => { e.stopPropagation(); buzz(20); play(); });
  // нажатие по готовой надписи — сноп искр и вспышка пламени
  scene.addEventListener('click', (e) => {
    if (!done || e.target.closest('#fire-again')) return;
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    for (let i = 0; i < 30; i++) spawn('ember', x, y, 1.3);
    heatBlob(x, y, 14, 0.95);
    light.a += 0.25;
    buzz(15);
  });

  return { enter, leave, resize };
})();

/* =====================================================================
   Сцена 2 · «43» из фотографий
   ===================================================================== */

const Mosaic = (() => {
  const el = $('#mosaic');
  const DIG = {
    4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
    3: ['.###.', '#...#', '....#', '..##.', '....#', '#...#', '.###.'],
  };
  const tiles = [];
  let k = 0;
  [4, 3].forEach((d, di) => DIG[d].forEach((row, r) => [...row].forEach((ch, c) => {
    if (ch !== '#') return;
    const name = MOSAIC[k++ % MOSAIC.length];
    const t = document.createElement('button');
    t.className = 'tile';
    t.setAttribute('aria-label', CAPTIONS[name] || 'Фото');
    t.style.gridRow = r + 1; t.style.gridColumn = c + 1 + di * 6;
    t.style.setProperty('--d', `${(c + di * 6) * 90 + r * 35}ms`);
    t.append(img(T(name)));
    t.addEventListener('click', () => { const l = [...new Set(MOSAIC)]; Lightbox.open(l.map((n) => ({ src: n, cap: CAPTIONS[n] })), l.indexOf(name), t); });
    el.append(t); tiles.push(t);
  })));

  function size() {
    const sc = $('#s-43');
    const availW = sc.clientWidth - 28;
    const availH = sc.clientHeight - parseFloat(getComputedStyle(sc).paddingTop) - parseFloat(getComputedStyle(sc).paddingBottom) - (isSmall() ? 175 : 215);
    const cell = Math.floor(clamp(Math.min(availW / 11.7, availH / 7.5), 22, 82));
    el.style.setProperty('--cell', `${cell}px`);
    el.style.setProperty('--gap', `${Math.max(3, Math.round(cell * 0.08))}px`);
  }
  function enter() {
    size();
    el.classList.remove('done');
    const W = innerWidth, H = innerHeight;
    tiles.forEach((t, i) => {
      if (reduceMotion) return;
      t.animate([
        { transform: `translate(${rand(-W * 0.6, W * 0.6)}px, ${rand(-H * 0.7, H * 0.7)}px) rotate(${rand(-200, 200)}deg) scale(.25)`, opacity: 0 },
        { opacity: 1, offset: 0.4 },
        { transform: 'none', opacity: 1 },
      ], { duration: rand(1100, 1600), delay: 250 + i * 42, easing: 'cubic-bezier(.2,.9,.25,1.12)', fill: 'backwards' });
    });
    setTimeout(() => { el.classList.add('done'); Nav.done('s-43'); if (isTouch) toast('👈 Листай свайпом или жми «Дальше»'); }, reduceMotion ? 300 : 2600);
  }
  return { enter, size };
})();

/* =====================================================================
   Сцена 2 · Семейная вселенная
   ===================================================================== */

const Universe = (() => {
  const cosmos = $('#cosmos'), cv = $('#orbits'), ctx = cv.getContext('2d'), sun = $('#sun');
  const SPEED = [0.36, 0.27, 0.2, 0.155];
  const PHASE = [0.4, 2.3, 4.1, 5.6];
  const rgb = (hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16)).join(',');
  const easeOut = (p) => 1 - Math.pow(1 - p, 3);
  let planets = [], orbits = [], W = 0, H = 0, dpr = 1, P_ = 60, sunD = 120;
  let time = 0, clock = 0, intro = 0, last = 0, raf = 0, paused = false, nextStar = 2.5;
  let shooting = [], ripples = [];
  const seen = new Set();

  setFace($('.sun-face', sun), MOM.face);
  sun.addEventListener('click', () => tap(MOM, W / 2, H / 2, '255,214,130', $('.sun-face', sun)));

  FAMILY.forEach((f, i) => {
    const b = h(`<button class="planet${f.ring ? ' ring' : ''}" aria-label="${f.name}"><span class="planet-face"><span class="planet-shade"></span></span><span class="planet-name">${f.name}</span></button>`);
    b.style.setProperty('--c', f.color);
    const face = $('.planet-face', b);
    setFace(face, f.face);
    const p = { el: b, face, shade: $('.planet-shade', b), i, f, c: rgb(f.color), x: 0, y: 0, th: 0, k: 1, s: 1, e: 0 };
    b.addEventListener('click', () => tap(f, p.x, p.y, p.c, face));
    cosmos.append(b);
    planets.push(p);
  });

  function layout() {
    W = cosmos.clientWidth; H = cosmos.clientHeight;
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const m = Math.min(W, H);
    sunD = clamp(m * 0.27, 84, 170);
    P_ = clamp(m * 0.13, 52, 78);
    sun.style.setProperty('--sun', `${sunD}px`);
    planets.forEach((p) => p.el.style.setProperty('--p', `${P_}px`));
    const amax = W / 2 - P_ / 2 - 8, bmax = H / 2 - P_ / 2 - 22;
    const a0 = sunD / 2 + P_ * 0.6 + 14, b0 = sunD / 2 + P_ * 0.55 + 12;
    orbits = [1, 2, 3, 4].map((k) => ({ a: a0 + Math.max(0, amax - a0) * (k / 4), b: b0 + Math.max(0, bmax - b0) * (k / 4) }));
    place(); draw(0);
  }

  // планеты: при входе разлетаются от солнца по спирали, потом спокойно кружат
  function place() {
    planets.forEach((p) => {
      const o = orbits[p.i];
      p.e = reduceMotion ? 1 : easeOut(clamp((intro - 0.2 - p.i * 0.16) / 1.6, 0, 1));
      p.k = 0.2 + 0.8 * p.e;
      p.th = PHASE[p.i] + SPEED[p.i] * time - (1 - p.e) * 2.6;
      p.x = W / 2 + o.a * p.k * Math.cos(p.th); p.y = H / 2 + o.b * p.k * Math.sin(p.th);
      const depth = (Math.sin(p.th) + 1) / 2; // 1 — ближе к нам, 0 — за солнцем
      p.s = (0.82 + depth * 0.26) * (0.4 + 0.6 * p.e);
      p.el.style.transform = `translate(${p.x - P_ / 2}px, ${p.y - P_ / 2}px) scale(${p.s})`;
      p.el.style.zIndex = Math.sin(p.th) > -0.15 ? 20 : 4;
      p.el.style.opacity = p.e < 1 ? Math.min(1, p.e * 1.6) : '';
      // освещённая сторона всегда смотрит на солнце
      const toSun = Math.atan2(H / 2 - p.y, W / 2 - p.x);
      p.shade.style.transform = `rotate(${toSun - Math.PI}rad)`;
      p.shade.style.opacity = (0.72 + (1 - depth) * 0.28).toFixed(3);
    });
  }

  function draw(dt) {
    const cx = W / 2, cy = H / 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    // орбиты: дальняя половина — пунктир, ближняя — светлее (ощущение наклона)
    orbits.forEach((o, i) => {
      const e = reduceMotion ? 1 : easeOut(clamp((intro - 0.05 - i * 0.12) / 1.3, 0, 1));
      if (e <= 0) return;
      const a0 = -Math.PI / 2, a1 = a0 + e * Math.PI * 2;
      ctx.setLineDash([2, 7]); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,230,176,.17)';
      ctx.beginPath(); ctx.ellipse(cx, cy, o.a, o.b, 0, a0, a1); ctx.stroke();
      ctx.setLineDash([]);
      const g = ctx.createLinearGradient(0, cy - o.b, 0, cy + o.b);
      g.addColorStop(0, 'rgba(255,230,176,0)'); g.addColorStop(0.5, 'rgba(255,230,176,.04)'); g.addColorStop(1, 'rgba(255,230,176,.32)');
      ctx.strokeStyle = g; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(cx, cy, o.a, o.b, 0, a0, a1); ctx.stroke();
    });
    // хвосты-кометы за планетами
    planets.forEach((p) => {
      if (p.e <= 0) return;
      const o = orbits[p.i], N = 18, span = 0.9 * (0.5 + 0.5 * p.e);
      ctx.lineCap = 'butt';
      for (let j = 0; j < N; j++) {
        const f = 1 - j / N, a1 = p.th - span * (j / N), a0 = p.th - span * ((j + 1) / N);
        ctx.strokeStyle = `rgba(${p.c},${(f * f * 0.5 * p.e).toFixed(3)})`;
        ctx.lineWidth = P_ * 0.2 * f * p.s + 0.6;
        ctx.beginPath(); ctx.ellipse(cx, cy, o.a * p.k, o.b * p.k, 0, a0, a1); ctx.stroke();
      }
    });
    ctx.lineCap = 'round';
    // зовущие кольца вокруг тех, кого ещё не открыли
    [...planets, { f: MOM, x: cx, y: cy, c: '255,214,130', s: 1, e: 1, sun: true }].forEach((p, i) => {
      if (seen.has(p.f.id) || p.e < 1) return;
      const ph = (clock * 0.55 + i * 0.22) % 1, r0 = p.sun ? sunD / 2 : (P_ / 2) * p.s;
      ctx.strokeStyle = `rgba(${p.c},${((1 - ph) * 0.55).toFixed(3)})`; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(p.x, p.y, r0 + 4 + ph * (p.sun ? 26 : 16), 0, Math.PI * 2); ctx.stroke();
    });
    // круги от нажатия
    ripples = ripples.filter((r) => (r.t += dt) < 0.8);
    ripples.forEach((r) => {
      const q = r.t / 0.8;
      ctx.strokeStyle = `rgba(${r.c},${((1 - q) * 0.8).toFixed(3)})`; ctx.lineWidth = 3 * (1 - q) + 0.5;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r + easeOut(q) * 60, 0, Math.PI * 2); ctx.stroke();
    });
    // падающие звёзды
    if (!reduceMotion && (nextStar -= dt) <= 0) {
      nextStar = rand(2.2, 5.5);
      const dir = Math.random() < 0.5 ? 1 : -1, sp = rand(420, 620), ang = rand(0.3, 0.6);
      shooting.push({ x: dir > 0 ? rand(-40, W * 0.5) : rand(W * 0.5, W + 40), y: rand(-20, H * 0.35), vx: dir * Math.cos(ang) * sp, vy: Math.sin(ang) * sp, t: 0, max: rand(0.7, 1.1) });
    }
    shooting = shooting.filter((s) => (s.t += dt) < s.max);
    shooting.forEach((s) => {
      s.x += s.vx * dt; s.y += s.vy * dt;
      const a = Math.sin(Math.PI * (s.t / s.max)), tx = s.x - s.vx * 0.14, ty = s.y - s.vy * 0.14;
      const g = ctx.createLinearGradient(tx, ty, s.x, s.y);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(255,246,220,${(0.85 * a).toFixed(3)})`);
      ctx.strokeStyle = g; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(s.x, s.y); ctx.stroke();
      ctx.fillStyle = `rgba(255,250,235,${a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, 1.6, 0, Math.PI * 2); ctx.fill();
    });
  }

  function frame(t) {
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t;
    clock += dt; intro += dt;
    if (!paused && !reduceMotion) time += dt;
    place(); draw(dt);
    raf = requestAnimationFrame(frame);
  }

  // нажатие: планета «подпрыгивает», расходится круг — и открывается карточка
  function tap(f, x, y, c, el) {
    if (paused) return;
    paused = true;
    ripples.push({ x, y, c, r: f === MOM ? sunD / 2 : P_ / 2, t: 0 });
    buzz(12);
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 380, easing: EASE_OUT });
    setTimeout(() => { if (Nav.id === 's-universe') openCard(f); else paused = false; }, reduceMotion ? 0 : 170);
  }
  function openCard(f) {
    paused = true;
    const node = h(`<div class="pcard"><div></div><div class="pcard-info">
      <p class="overline">${f.orbit} · ${f.role}</p>
      <h3 class="pcard-name">${f.title || f.name}</h3>
      <p class="pcard-date hand">${f.date}</p>
      <p class="pcard-text">${f.text}</p>
      <span class="fact">${f.fact()}</span></div></div>`);
    node.firstElementChild.replaceWith(polaroid(f.photo, CAPTIONS[f.photo] || f.name, { r: rand(-4, 3).toFixed(1) }));
    Modal.open(node, () => { paused = false; });
    seen.add(f.id);
    if (seen.size >= 2) Nav.done('s-universe');
  }
  return {
    layout,
    enter() {
      intro = 0; last = 0; shooting = []; ripples = []; paused = false;
      layout();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
      setTimeout(() => Nav.done('s-universe'), 9000);
    },
    leave() { cancelAnimationFrame(raf); },
  };
})();

/* =====================================================================
   Сцена 3 · Машина времени
   ===================================================================== */

const TimeMachine = (() => {
  const flap = $$('#flap span'), box = $('#tm-photo'), copy = $('#tm-copy'), track = $('#tm-track'), fill = $('#tm-fill'), lever = $('#lever');
  let idx = -1, year = 2006, busy = false, rollTimer = 0;

  const nodes = TIMELINE.map((ev, i) => {
    const b = h(`<button class="tm-node" aria-label="${ev.year}"><i></i><b>${ev.year}</b></button>`);
    b.addEventListener('click', () => show(i));
    track.append(b);
    return b;
  });

  function flipTo(str, dur) {
    [...str].forEach((ch, i) => {
      const s = flap[i];
      if (s.textContent === ch) return;
      if (reduceMotion) { s.textContent = ch; return; }
      s.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(-90deg)' }], { duration: dur / 2, easing: 'ease-in' }).onfinish = () => {
        s.textContent = ch;
        s.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0)' }], { duration: dur / 2, easing: 'ease-out' });
      };
    });
  }
  function roll(to) {
    clearInterval(rollTimer);
    const steps = Math.abs(to - year);
    if (!steps) { flipTo(String(to), 300); return 0; }
    const dir = Math.sign(to - year);
    const every = clamp(1100 / steps, 70, 200);
    Stars.warp(0.035);
    rollTimer = setInterval(() => {
      year += dir;
      flipTo(String(year), every * 0.9);
      if (year === to) clearInterval(rollTimer);
      else Stars.warp(0.03);
    }, every);
    return steps * every;
  }
  function photos(ev) {
    $$('.polaroid', box).forEach((p) => { p.classList.add('gone'); setTimeout(() => p.remove(), 650); });
    const list = ev.photos;
    // второе фото — сзади, первое — спереди
    [...list].reverse().forEach((ph, k) => {
      const main = k === list.length - 1;
      const f = polaroid(ph.src, ph.cap, { pos: ph.pos });
      f.classList.add('develop');
      if (!main) {
        f.classList.add('second');
        f.style.setProperty('--x', `${isSmall() ? 42 : 110}px`);
        f.style.setProperty('--y', `${isSmall() ? -6 : -30}px`);
        f.style.setProperty('--r', `${rand(7, 11).toFixed(1)}deg`);
      } else {
        f.style.setProperty('--x', list.length > 1 ? `${isSmall() ? -22 : -50}px` : '0px');
        f.style.setProperty('--r', `${rand(-5, -1).toFixed(1)}deg`);
      }
      f.style.animationDelay = main ? '.15s' : '0s';
      f.style.cursor = 'zoom-in';
      f.addEventListener('click', () => Lightbox.open(list.map((x) => ({ src: x.src, cap: x.cap })), list.length - 1 - k, $('img', f)));
      if (ph.src === PREGNANT) Kamil.attach($('.ph', f));
      box.append(f);
    });
  }
  function show(i) {
    if (i === idx || busy) return;
    busy = true;
    const ev = TIMELINE[i];
    idx = i;
    nodes.forEach((n, k) => { n.classList.toggle('on', k === i); n.classList.toggle('past', k < i); });
    fill.style.width = `${(i / (TIMELINE.length - 1)) * 100}%`;
    copy.classList.add('swap');
    const t = roll(ev.year);
    setTimeout(() => {
      $('#tm-date').textContent = ev.date;
      $('#tm-title').textContent = ev.title;
      $('#tm-text').textContent = ev.text;
      $('#tm-hint').textContent = ev.hint || '';
      copy.classList.remove('swap');
      photos(ev);
      lever.innerHTML = i === TIMELINE.length - 1 ? `${ico('rew')}<span>Вернуться в 2006</span>` : `${ico('ff')}<span>Перемотать вперёд</span>`;
      busy = false;
      if (i === TIMELINE.length - 1) Nav.done('s-time');
    }, Math.max(380, t));
  }
  lever.addEventListener('click', () => show((idx + 1) % TIMELINE.length));
  return { enter() { if (idx < 0) show(0); } };
})();

/* =====================================================================
   Своя песня у страницы: играет, пока мы на ней, потом снова «Escape»
   ===================================================================== */

function pageSong(audioSel, chipSel) {
  const a = $(audioSel), chip = $(chipSel);
  let here = false, fadeT = 0;
  const VOL = 0.75; // на компьютере чуть тише оригинала; iPhone громкость не меняет
  const vol = (v) => { try { a.volume = v; } catch (e) { /* iOS */ } };
  a.addEventListener('play', () => chip.classList.add('playing'));
  a.addEventListener('pause', () => chip.classList.remove('playing'));
  // если включили «Escape» кнопкой сверху — своя песня замолкает
  $('#song').addEventListener('play', () => { if (!a.paused) a.pause(); });
  function play() { clearInterval(fadeT); Music.hold(); vol(VOL); a.play().catch(() => {}); }
  chip.addEventListener('click', () => { if (a.paused) play(); else a.pause(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!a.paused) { a.pause(); a.dataset.resume = '1'; } }
    else if (a.dataset.resume && here) { delete a.dataset.resume; play(); }
  });
  return {
    preload() { if (a.preload !== 'auto') { a.preload = 'auto'; a.load(); } },
    enter() {
      here = true;
      try { a.currentTime = 0; } catch (e) { /* ещё не загружено */ }
      play();
    },
    leave() {
      here = false; delete a.dataset.resume;
      clearInterval(fadeT);
      if (a.paused) { Music.release(); return; }
      // плавно уводим и только потом возвращаем «Escape»
      let v = VOL;
      fadeT = setInterval(() => {
        v -= 0.08; vol(Math.max(0, v));
        if (v <= 0) { clearInterval(fadeT); a.pause(); }
      }, 40);
      Music.release();
    },
  };
}

const YoungSong = pageSong('#song-young', '#np-young');
const FilmSong = pageSong('#song-film', '#np-film');

/* =====================================================================
   Сцена · «Мама и папа молодые» — медленное слайд-шоу под припев
   ===================================================================== */

const Young = (() => {
  const box = $('#yshow'), stage = $('#ystage'), cap = $('#ycap'), dotsBox = $('#ydots');
  const LIST = YOUNG.map((y) => ({ src: y.src, cap: CAPTIONS[y.src] || '' }));
  const EVERY = 6200; // сколько показываем одно фото
  let built = false, i = -1, timer = 0, slides = [], dots = [];

  function build() {
    built = true;
    slides = YOUNG.map((y, k) => {
      const f = h('<figure class="yslide"></figure>');
      f.append(img(P(y.src), { pos: y.pos }));
      // у каждого фото свой медленный наезд: откуда и куда «едет камера»
      f.style.setProperty('--kx', `${k % 2 ? -2.5 : 2.5}%`);
      f.style.setProperty('--ky', `${k % 3 === 0 ? -2 : 1.5}%`);
      f.style.transformOrigin = y.pos;
      f.addEventListener('click', () => Lightbox.open(LIST, k, $('img', f)));
      stage.append(f);
      return f;
    });
    dots = YOUNG.map((_, k) => {
      const d = h('<button class="ydot" aria-label="Фото"></button>');
      d.setAttribute('aria-label', `Фото ${k + 1}`);
      d.addEventListener('click', () => { show(k); loop(); });
      dotsBox.append(d);
      return d;
    });
    size();
  }
  function size() {
    if (!built) return;
    const W = box.clientWidth, H = box.clientHeight - cap.offsetHeight - dotsBox.offsetHeight - 18;
    const r = isSmall() ? 0.86 : 1.18; // ширина к высоте
    let w = Math.min(W, H * r);
    stage.style.width = `${Math.round(w)}px`;
    stage.style.height = `${Math.round(w / r)}px`;
  }
  function show(k) {
    if (k === i) return;
    const prev = slides[i];
    i = k;
    if (prev) { prev.classList.remove('on'); prev.classList.add('off'); setTimeout(() => prev.classList.remove('off'), 1600); }
    const s = slides[k];
    s.classList.remove('off');
    void s.offsetWidth; // перезапуск наезда
    s.classList.add('on');
    dots.forEach((d, n) => d.classList.toggle('on', n === k));
    cap.classList.remove('show');
    setTimeout(() => { cap.textContent = LIST[k].cap; cap.classList.add('show'); }, 380);
  }
  function loop() {
    clearInterval(timer);
    timer = setInterval(() => show((i + 1) % slides.length), EVERY);
  }
  return {
    preload() { YOUNG.forEach((y) => { const im = new Image(); im.src = P(y.src); }); },
    enter() {
      if (!built) build(); else size();
      show(0);
      loop();
      YoungSong.enter();
      setTimeout(() => { if (Nav.id === 's-young') Nav.done('s-young'); }, EVERY * 2);
    },
    leave() { clearInterval(timer); YoungSong.leave(); },
    resize: size,
  };
})();

/* =====================================================================
   Сцена · Плёнка «Маленький Мансур»
   Две киноленты едут навстречу; ленту можно потянуть пальцем, кадр — открыть
   ===================================================================== */

const Film = (() => {
  const box = $('#film');
  const PITCH = 16, GAP = 12; // шаг перфорации и чёрная полоска между кадрами
  const FRAMES = FILM.flat().map(([src]) => ({ src, cap: CAPTIONS[src] || '' }));
  const strips = [];
  let built = false, raf = 0, last = 0, active = false, preloaded = false;

  function preload() {
    if (preloaded) return; preloaded = true;
    FILM.flat().forEach(([n]) => { const i = new Image(); i.src = P(n); });
  }

  function build() {
    built = true;
    let base = 0;
    FILM.forEach((list, si) => {
      const el = h(`<div class="strip s${si}"><div class="track"></div></div>`);
      const track = $('.track', el);
      // кадры дважды подряд — чтобы лента крутилась без шва
      for (let rep = 0; rep < 2; rep++) {
        list.forEach(([name, pos], k) => {
          const b = h(`<button class="frame" aria-label="${CAPTIONS[name] || 'Фото'}"${rep ? ' tabindex="-1" aria-hidden="true"' : ''}><span class="fph"></span></button>`);
          $('.fph', b).append(img(P(name), { pos }));
          b.dataset.k = base + k;
          track.append(b);
        });
      }
      base += list.length;
      box.append(el);
      const st = { el, track, x: 0, v: 0, dir: si ? 1 : -1, speed: si ? 20 : 26, w: 0, drag: null };
      grab(st);
      strips.push(st);
    });
    size();
  }

  function size() {
    if (!built) return;
    const H = box.clientHeight;
    const small = isSmall();
    const band = small ? 17 : 22;
    const stripH = Math.floor(clamp((H - (small ? 14 : 22)) / 2, 120, small ? 250 : 290));
    const fh = stripH - band * 2;
    // на узком экране кадр ближе к квадрату — меньше обрезаем вертикальные фото
    const cell = Math.max(PITCH * 6, Math.round((fh * (small ? 1.1 : 1.24) + GAP) / PITCH) * PITCH);
    box.style.setProperty('--band', `${band}px`);
    box.style.setProperty('--fh', `${fh}px`);
    box.style.setProperty('--fw', `${cell - GAP}px`);
    strips.forEach((st, si) => {
      st.w = cell * FILM[si].length;
      if (!st.x) st.x = si ? -st.w * 0.62 : -cell * 0.35;
      place(st);
    });
  }

  function place(st) {
    // держим сдвиг в пределах одной копии ленты
    if (st.x <= -st.w) st.x += st.w;
    if (st.x > 0) st.x -= st.w;
    st.track.style.transform = `translate3d(${st.x}px, 0, 0)`;
  }

  function frame(t) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    strips.forEach((st) => {
      if (st.drag) return;
      const cruise = reduceMotion ? 0 : st.dir * st.speed;
      st.v += (cruise - st.v) * Math.min(1, dt * 1.6); // после броска плавно возвращается к своему ходу
      st.x += st.v * dt;
      place(st);
    });
    if (active) raf = requestAnimationFrame(frame);
  }

  function grab(st) {
    let sx = 0, x0 = 0, lx = 0, lt = 0, moved = false;
    st.el.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      st.drag = e.pointerId; moved = false;
      sx = lx = e.clientX; x0 = st.x; lt = performance.now(); st.v = 0;
      try { st.el.setPointerCapture(e.pointerId); } catch (_) { /* не страшно */ }
      st.el.classList.add('held');
    });
    st.el.addEventListener('pointermove', (e) => {
      if (st.drag !== e.pointerId) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 6) moved = true;
      const now = performance.now(), dtt = Math.max(1, now - lt);
      st.v = st.v * 0.6 + ((e.clientX - lx) / dtt) * 1000 * 0.4;
      lx = e.clientX; lt = now;
      st.x = x0 + dx; place(st);
    });
    const up = (e) => {
      if (st.drag !== e.pointerId) return;
      st.drag = null;
      st.el.classList.remove('held');
      st.v = clamp(st.v, -1600, 1600);
      if (!moved && e.type === 'pointerup') {
        const f = document.elementFromPoint(e.clientX, e.clientY);
        const b = f && f.closest('.frame');
        if (b) { st.v = 0; Lightbox.open(FRAMES, +b.dataset.k, $('img', b)); }
      }
    };
    st.el.addEventListener('pointerup', up);
    st.el.addEventListener('pointercancel', up);
    // с клавиатуры кадр открывается обычным нажатием
    st.el.addEventListener('keydown', (e) => {
      const b = e.target.closest('.frame');
      if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); Lightbox.open(FRAMES, +b.dataset.k, $('img', b)); }
    });
  }

  return {
    preload,
    enter() {
      if (!built) build(); else size();
      active = true; last = performance.now();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
      FilmSong.enter();
      setTimeout(() => { if (Nav.id === 's-film') Nav.done('s-film'); }, 6000);
    },
    leave() { active = false; cancelAnimationFrame(raf); FilmSong.leave(); },
    resize: size,
  };
})();

/* =====================================================================
   Сцена 4 · Фотостол
   ===================================================================== */

const Album = (() => {
  const deck = $('#deck'), count = $('#deck-count');
  const N = ALBUM.length, SHOW = 4;
  const tilt = ALBUM.map(() => rand(3, 8) * (Math.random() < 0.5 ? -1 : 1)); // у каждой фотки свой наклон в стопке
  const live = new Map(); // номер фото → карточка на столе
  let i = 0, entered = false;

  // поза карточки на глубине d (0 — верхняя): чем глубже, тем меньше, ниже и кривее
  function pose(d, k, x = 0, y = 0, extra = 0) {
    const r = d <= 0 ? tilt[k] * 0.18 : tilt[k] * Math.min(1, d);
    return `translate(-50%, -50%) translate(${x}px, ${y + d * 9}px) rotate(${r + extra}deg) scale(${1 - d * 0.045})`;
  }
  function fit(el, name) {
    const [w, hh] = DIMS[name] || [4, 3];
    const W = Math.min(deck.clientWidth - 24, 560), H = deck.clientHeight - 64;
    const s = Math.max(0.05, Math.min(W / w, H / hh));
    el.style.setProperty('--w', `${Math.round(w * s)}px`);
    el.style.setProperty('--h', `${Math.round(hh * s)}px`);
  }
  function card(k) {
    if (live.has(k)) return live.get(k);
    const name = ALBUM[k];
    const el = h('<figure class="dcard"><div class="dph"></div><figcaption></figcaption></figure>');
    const ph = $('.dph', el);
    ph.append(img(P(name)));
    $('figcaption', el).textContent = CAPTIONS[name] || '';
    if (name === PREGNANT) Kamil.attach(ph);
    fit(el, name);
    el.style.opacity = '0';
    el.style.transform = pose(SHOW, k);
    deck.append(el);
    live.set(k, el);
    grab(el, k);
    return el;
  }
  function layout() {
    const want = new Set();
    for (let d = 0; d < SHOW; d++) {
      const k = (i + d) % N;
      want.add(k);
      const el = card(k);
      el.style.zIndex = String(100 - d);
      el.style.transition = '';
      el.style.transform = pose(d, k);
      el.style.opacity = '1';
      el.classList.toggle('top', d === 0);
      el.style.setProperty('--shade', String(Math.min(0.45, d * 0.13)));
    }
    // те, что ушли на дно стопки, тихо исчезают
    live.forEach((el, k) => {
      if (want.has(k)) return;
      live.delete(k);
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 500);
    });
    count.textContent = `${i + 1} / ${N}`;
    for (let d = SHOW; d < SHOW + 3; d++) new Image().src = P(ALBUM[(i + d) % N]);
  }
  // верхняя фотка улетает в сторону, под ней — следующая
  function next(dir = -1, from = null) {
    const k = i, el = live.get(k);
    i = (i + 1) % N;
    if (el) {
      live.delete(k);
      el.classList.remove('top');
      el.style.zIndex = '200';
      el.style.transition = 'transform .6s cubic-bezier(.3, .5, .4, 1), opacity .6s ease';
      const x = dir * (innerWidth * 0.75 + 260), y = (from ? from.dy * 0.5 : 0) - 50;
      el.style.transform = pose(0, k, x, y, dir * 32);
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 650);
    }
    layout();
    buzz(8);
  }
  // предыдущая фотка прилетает обратно на верх стопки
  function prev() {
    i = (i - 1 + N) % N;
    const k = i;
    if (live.has(k)) { live.get(k).remove(); live.delete(k); }
    const el = card(k);
    el.style.transition = 'none';
    el.style.transform = pose(0, k, -(innerWidth * 0.75 + 260), -50, -32);
    el.style.opacity = '0';
    void el.offsetWidth;
    layout();
    buzz(8);
  }
  function grab(el, k) {
    let st = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.button > 0 || live.get(i) !== el) return;
      st = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, moved: false, lx: e.clientX, lt: performance.now(), v: 0 };
      try { el.setPointerCapture(e.pointerId); } catch (_) { /* не страшно */ }
      el.style.transition = 'none';
      el.classList.add('grab');
    });
    el.addEventListener('pointermove', (e) => {
      if (!st) return;
      const now = performance.now();
      st.dx = e.clientX - st.x; st.dy = e.clientY - st.y;
      st.v = (e.clientX - st.lx) / Math.max(1, now - st.lt); st.lx = e.clientX; st.lt = now;
      if (Math.hypot(st.dx, st.dy) > 7) st.moved = true;
      el.style.transform = pose(0, k, st.dx, st.dy * 0.35, st.dx * 0.06);
      // фотка под низом чуть «подтягивается» вверх
      const under = live.get((i + 1) % N);
      if (under) {
        const p = Math.min(1, Math.abs(st.dx) / 160);
        under.style.transition = 'none';
        under.style.transform = pose(1 - p, (i + 1) % N);
        under.style.setProperty('--shade', String(0.13 * (1 - p)));
      }
    });
    const end = () => {
      if (!st) return;
      const s = st; st = null;
      el.classList.remove('grab');
      if (!s.moved) {
        layout();
        Lightbox.open(ALBUM.map((n) => ({ src: n, cap: CAPTIONS[n] })), k, $('img', el));
        return;
      }
      if (Math.abs(s.dx) > 90 || Math.abs(s.v) > 0.55) next(Math.sign(s.dx || s.v) || -1, s);
      else layout(); // не дотянул — фотка пружинит обратно
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
  $('#deck-next').addEventListener('click', () => next(-1));
  $('#deck-prev').addEventListener('click', prev);

  return {
    enter() {
      layout();
      // раздаём стопку: фотки прилетают снизу, верхняя — последней
      if (!reduceMotion) {
        for (let d = SHOW - 1; d >= 0; d--) {
          const k = (i + d) % N, el = live.get(k);
          el.animate([
            { transform: pose(d, k, rand(-80, 80), deck.clientHeight * 0.6 + 300, rand(-40, 40)), opacity: 0 },
            { transform: pose(d, k), opacity: 1 },
          ], { duration: 1000, delay: 200 + (SHOW - 1 - d) * 140, easing: EASE_OUT, fill: 'backwards' });
        }
      }
      if (!entered && isTouch) setTimeout(() => toast('👆 Смахни фото в сторону — под ним следующее'), 1600);
      entered = true;
      setTimeout(() => Nav.done('s-album'), 4000);
    },
    resize() { live.forEach((el, k) => fit(el, ALBUM[k])); },
  };
})();

/* =====================================================================
   Сцена 5 · Торт со свечами
   ===================================================================== */

const Cake = (() => {
  const candles = $$('.candle'), wrap = $('#cake-wrap'), lead = $('#cake-lead'), title = $('#cake-title');
  let done = false;
  const LEAD = lead.textContent, TITLE = title.innerHTML;

  candles.forEach((c) => $('.flame-btn', c).addEventListener('click', () => blow(c)));

  function blow(c) {
    if (c.classList.contains('out') || done) return;
    c.classList.add('out'); buzz(25);
    if (candles.every((x) => x.classList.contains('out'))) finish();
  }
  async function finish() {
    done = true;
    wrap.classList.add('out');
    await sleep(500);
    title.innerHTML = 'Желание <em class="gold">загадано!</em>';
    lead.textContent = 'Оно уже летит к звёздам… а мы знаем пару мечт, которые точно сбудутся ✨';
    const r = $('#cake').getBoundingClientRect();
    FX.confetti(r.left + r.width / 2, r.top + r.height * 0.25, 180, 1.15);
    setTimeout(() => FX.rain(120), 400);
    Nav.done('s-cake');
    await sleep(3600);
    if (Nav.id === 's-cake') Nav.go('s-wishes');
  }
  return {
    enter() {
      done = false;
      candles.forEach((c) => c.classList.remove('out'));
      wrap.classList.remove('out');
      lead.textContent = LEAD; title.innerHTML = TITLE;
    },
  };
})();

/* =====================================================================
   Сцена 6 · Мечты (скретч-карты)
   ===================================================================== */

const Wishes = (() => {
  const box = $('#wishes');
  let built = false;
  const cards = [];

  function build() {
    WISHES.forEach((w) => {
      const el = h(`<article class="wish" tabindex="0" aria-label="${w.label}: сотри слой">
        <div class="wish-ph">${w.emoji}</div>
        <div class="wish-info"><h3></h3><p></p><span class="wish-more">Подробнее ${ico('right')}</span></div>
        <canvas class="scratch"></canvas></article>`);
      $('.wish-ph', el).append(img(w.gallery[0], { pos: w.pos }));
      $('h3', el).textContent = `${w.emoji} ${w.title}`;
      $('p', el).textContent = w.short;
      box.append(el);
      const card = { el, w, revealed: false, cv: $('canvas', el) };
      cards.push(card);
      scratch(card);
      el.addEventListener('click', () => { if (card.revealed) details(w); });
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') card.revealed ? details(w) : reveal(card); });
    });
    built = true;
  }

  function paint(card) {
    const cv = card.cv, ctx = cv.getContext('2d', { willReadFrequently: true });
    const dpr = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, hh = cv.clientHeight;
    if (!w || !hh) return;
    cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, w, hh);
    g.addColorStop(0, '#b07c34'); g.addColorStop(0.22, '#f7d790'); g.addColorStop(0.45, '#c48f3e');
    g.addColorStop(0.7, '#ffe8ad'); g.addColorStop(1, '#a5732c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, hh);
    ctx.strokeStyle = 'rgba(255,255,255,.10)'; ctx.lineWidth = 1;
    for (let x = -hh; x < w; x += 6) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + hh, hh); ctx.stroke(); }
    for (let i = 0; i < (w * hh) / 700; i++) { ctx.fillStyle = `rgba(255,255,255,${rand(0.08, 0.5)})`; ctx.fillRect(rand(0, w), rand(0, hh), rand(1, 2.2), rand(1, 2.2)); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const big = clamp(Math.min(w, hh) / 4, 30, 64);
    ctx.font = `${big}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    ctx.fillStyle = '#000';
    ctx.fillText('🎁', w / 2, hh / 2 - big * 0.55);
    ctx.fillStyle = 'rgba(74,42,6,.9)';
    ctx.font = `800 ${clamp(w / 14, 15, 22)}px Manrope, sans-serif`;
    ctx.fillText(card.w.label, w / 2, hh / 2 + big * 0.25);
    ctx.font = `600 ${clamp(w / 24, 11, 14)}px Manrope, sans-serif`;
    ctx.fillStyle = 'rgba(74,42,6,.7)';
    ctx.fillText('сотри пальцем ✨', w / 2, hh / 2 + big * 0.25 + 22);
  }

  function scratch(card) {
    const cv = card.cv;
    let down = false, lastP = null, moves = 0;
    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const line = (a, b) => {
      const ctx = cv.getContext('2d');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = '#000'; ctx.globalAlpha = 1;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.lineWidth = clamp(cv.clientWidth / 6, 34, 64);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x + 0.01, b.y); ctx.stroke();
    };
    cv.addEventListener('pointerdown', (e) => { down = true; lastP = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (_) { /* не страшно */ } line(lastP, lastP); });
    cv.addEventListener('pointermove', (e) => {
      if (!down || card.revealed) return;
      const p = pos(e); line(lastP, p); lastP = p;
      if (++moves % 6 === 0 && cleared(cv) > 0.48) reveal(card);
    });
    const up = () => { if (!down) return; down = false; if (!card.revealed && cleared(cv) > 0.48) reveal(card); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }

  function cleared(cv) {
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    const { data } = ctx.getImageData(0, 0, cv.width, cv.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) { total++; if (data[i] < 100) clear++; }
    return total ? clear / total : 0;
  }

  function reveal(card) {
    if (card.revealed) return;
    card.revealed = true;
    card.el.classList.add('revealed'); buzz([20, 40, 20]);
    card.el.setAttribute('aria-label', `${card.w.title} — подробнее`);
    const r = card.el.getBoundingClientRect();
    FX.confetti(r.left + r.width / 2, r.top + r.height / 2, 90, 0.8);
    if (cards.every((c) => c.revealed)) { Nav.done('s-wishes'); setTimeout(() => FX.rain(90), 500); }
  }

  function details(w) {
    const node = h(`<div class="wdetail"><div><div class="wmain">${w.emoji}</div><div class="wthumbs"></div></div>
      <div class="winfo"><p class="overline">${w.label}</p><h3></h3><p class="wtext"></p><p class="credit"></p></div></div>`);
    $('h3', node).textContent = w.title;
    $('.wtext', node).textContent = w.text;
    $('.credit', node).textContent = w.credit;
    const main = $('.wmain', node), thumbs = $('.wthumbs', node);
    const set = (i) => {
      $$('img', main).forEach((x) => x.remove());
      main.append(img(w.gallery[i]));
      $$('button', thumbs).forEach((b, k) => b.classList.toggle('on', k === i));
    };
    w.gallery.forEach((src, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', `Фото ${i + 1}`);
      b.append(img(src)); b.addEventListener('click', () => set(i));
      thumbs.append(b);
    });
    set(0);
    Modal.open(node);
  }

  return {
    enter() {
      if (!built) build();
      const go = () => cards.forEach((c) => { if (!c.revealed) paint(c); });
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(go));
    },
    resize() { if (built) cards.forEach((c) => { if (!c.revealed) paint(c); }); },
  };
})();

/* =====================================================================
   Сцена 7 · Письмо и финал
   ===================================================================== */

const Letter = (() => {
  const body = $('#letter-body'), sign = $('#letter-sign'), stats = $('#stats'), actions = $('#final-actions'), lanterns = $('#lanterns');
  let typed = false, typing = false, skip = false;

  sign.innerHTML = SIGNATURE;

  // фонарики с пожеланиями
  LANTERN_WORDS.forEach((w, i) => {
    const l = h('<div class="lantern"><i></i><span></span></div>');
    $('span', l).textContent = w;
    const dur = rand(16, 26);
    l.style.setProperty('--x', `${(i / LANTERN_WORDS.length) * 92 + rand(0, 6)}%`);
    l.style.setProperty('--t', `${dur}s`);
    l.style.setProperty('--d', `${-rand(0, dur)}s`);
    l.style.setProperty('--s', `${rand(16, 28)}px`);
    lanterns.append(l);
  });

  const STATS = [
    () => [daysSince(DATES.momBirth), (n) => `${plural(n, ['день', 'дня', 'дней'])} ты делаешь этот мир лучше`],
    () => [daysSince(DATES.wedding), (n) => `${plural(n, ['день', 'дня', 'дней'])} вместе с папой`],
    () => [daysSince(DATES.mansur), (n) => `${plural(n, ['день', 'дня', 'дней'])} ты — мама`],
  ];
  STATS.forEach(() => stats.append(h('<div class="stat"><b>0</b><small></small></div>')));

  function countUp() {
    $$('.stat', stats).forEach((el, i) => {
      const [n, label] = STATS[i]();
      $('small', el).textContent = label(n);
      setTimeout(() => {
        el.classList.add('show');
        const t0 = performance.now(), D = 1800;
        const tick = (t) => {
          const k = clamp((t - t0) / D, 0, 1), e = 1 - Math.pow(1 - k, 3);
          $('b', el).textContent = fmt(Math.round(n * e));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, i * 220);
    });
  }

  // темп письма: примерно 18 букв в секунду и паузы после знаков препинания — чтобы мама успевала читать
  const PACE = { char: 55, ',': 230, '—': 260, ':': 260, '.': 560, '!': 600, '?': 600, '\n': 480 };
  let follow = true; // лента сама едет за текстом, пока мама не отмотала вверх перечитать
  const nearEnd = () => body.scrollHeight - body.clientHeight - body.scrollTop < 40;
  body.addEventListener('touchmove', () => { if (typing) follow = false; }, { passive: true });
  body.addEventListener('wheel', () => { if (typing) follow = false; }, { passive: true });
  body.addEventListener('scroll', () => { if (typing && !follow && nearEnd()) follow = true; }, { passive: true });

  async function type() {
    typing = true; skip = false; follow = true;
    body.textContent = ''; body.classList.add('typing');
    const text = document.createTextNode('');
    body.append(text);
    const chars = [...LETTER];
    let i = 0;
    await new Promise((resolve) => {
      let lastT = 0, wait = 0;
      const step = (t) => {
        if (skip) { body.textContent = LETTER; return resolve(); }
        wait -= lastT ? Math.min(100, t - lastT) : 0; lastT = t;
        while (wait <= 0 && i < chars.length) {
          const ch = chars[i++];
          text.appendData(ch);
          wait += PACE[ch] || PACE.char;
        }
        // плавно подкручиваем вниз, без рывков на каждой новой строке
        if (follow) body.scrollTop += (body.scrollHeight - body.clientHeight - body.scrollTop) * 0.12;
        if (i < chars.length) requestAnimationFrame(step); else resolve();
      };
      requestAnimationFrame(step);
    });
    body.classList.remove('typing');
    typing = false; typed = true;
    finale();
  }
  function finale() {
    sign.classList.add('show');
    body.scrollTop = body.scrollHeight;
    setTimeout(() => body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' }), 450);
    countUp();
    setTimeout(() => actions.classList.add('show'), 700);
    setTimeout(() => FX.show(5, 420), 500);
  }
  $('#letter').addEventListener('click', () => { if (typing) skip = true; });
  $('#fireworks-btn').addEventListener('click', () => { buzz([15, 60, 15, 60, 15]); FX.show(8, 300); setTimeout(() => FX.rain(140), 900); });
  $('#restart').addEventListener('click', () => Nav.go(1));

  return {
    enter() {
      if (typed) { body.textContent = LETTER; body.scrollTop = 0; finale(); return; }
      setTimeout(type, reduceMotion ? 0 : 900);
    },
  };
})();

/* =====================================================================
   Навигация между сценами
   ===================================================================== */

const Nav = (() => {
  const scenes = $$('.scene'), nav = $('#nav'), prev = $('#prev'), next = $('#next'), dotsBox = $('#dots'), chapter = $('#chapter');
  // что делать при входе/выходе со сцены — по её id, чтобы порядок сцен можно было менять
  const HOOKS = {
    's-name': { enter: Fire.enter, leave: Fire.leave },
    's-43': { enter: Mosaic.enter },
    's-universe': { enter: Universe.enter, leave: Universe.leave },
    's-time': { enter() { TimeMachine.enter(); Young.preload(); Film.preload(); YoungSong.preload(); FilmSong.preload(); } },
    's-young': { enter: Young.enter, leave: Young.leave },
    's-film': { enter: Film.enter, leave: Film.leave },
    's-album': { enter: Album.enter },
    's-cake': { enter: Cake.enter },
    's-wishes': { enter: Wishes.enter },
    's-letter': { enter: Letter.enter },
  };
  const hook = (i) => (scenes[i] && HOOKS[scenes[i].id]) || {};
  const index = (k) => (typeof k === 'string' ? scenes.findIndex((s) => s.id === k) : k);
  let cur = -1, lock = false;
  const seen = new Set();

  const dots = scenes.slice(1).map((s, i) => {
    const d = document.createElement('span'); d.className = 'dot'; d.title = s.dataset.title;
    dotsBox.append(d); return d;
  });

  function go(k, first = false) {
    const i = index(k);
    if (i < 0 || i >= scenes.length || i === cur || lock) return;
    lock = true; setTimeout(() => { lock = false; }, 650);
    Modal.close(); Lightbox.close(); Kamil.hide();
    const fwd = i > cur, from = scenes[cur], to = scenes[i];
    if (from) {
      (hook(cur).leave || (() => {}))();
      from.classList.remove('active', 'pre-fwd', 'pre-back');
      from.classList.add(fwd ? 'out-fwd' : 'out-back');
      setTimeout(() => from.classList.remove('out-fwd', 'out-back'), 1000);
    }
    to.classList.remove('out-fwd', 'out-back');
    to.classList.add('notrans', fwd ? 'pre-fwd' : 'pre-back');
    void to.offsetWidth;
    to.classList.remove('notrans');
    requestAnimationFrame(() => { if (cur !== i) return; to.classList.remove('pre-fwd', 'pre-back'); to.classList.add('active'); });
    cur = i; seen.add(i);
    if (!first) Stars.warp(fwd ? 0.028 : 0.018);

    nav.classList.toggle('hidden', i === 0);
    prev.disabled = i <= 1;
    next.hidden = i === scenes.length - 1;
    next.classList.remove('pulse');
    dots.forEach((d, k) => { d.classList.toggle('on', k + 1 === i); d.classList.toggle('seen', seen.has(k + 1)); });
    chapter.classList.toggle('show', i > 0);
    chapter.innerHTML = i > 0 ? `<b>${String(i).padStart(2, '0')} / ${String(scenes.length - 1).padStart(2, '0')}</b>${to.dataset.title}` : '';

    (hook(i).enter || (() => {}))();
  }

  prev.addEventListener('click', () => go(cur - 1));
  next.addEventListener('click', () => go(cur + 1));
  dots.forEach((d, k) => d.addEventListener('click', () => go(k + 1)));

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (Kamil.isOpen) Kamil.hide(); else if (Lightbox.isOpen) Lightbox.close(); else Modal.close(); return; }
    if (Lightbox.isOpen) { if (e.key === 'ArrowRight') Lightbox.step(1); if (e.key === 'ArrowLeft') Lightbox.step(-1); return; }
    if (Modal.isOpen || Kamil.isOpen || cur === 0) return;
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft' && cur > 1) go(cur - 1);
  });

  // свайпы на телефоне
  let sx = 0, sy = 0, st = 0, ok = false;
  addEventListener('touchstart', (e) => {
    const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now();
    ok = !e.target.closest('[data-noswipe], .modal, .lightbox, .kamil, .letter-body') && cur > 0;
  }, { passive: true });
  addEventListener('touchend', (e) => {
    if (!ok) return;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Date.now() - st < 700 && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0) go(cur + 1); else if (cur > 1) go(cur - 1);
    }
  }, { passive: true });

  return {
    go,
    done(k) { const i = k === undefined ? cur : index(k); if (i === cur && cur < scenes.length - 1) next.classList.add('pulse'); },
    get current() { return cur; },
    get id() { return scenes[cur] ? scenes[cur].id : ''; },
  };
})();

/* =====================================================================
   Старт
   ===================================================================== */

let resizeT = 0;
addEventListener('resize', () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    Stars.resize(); FX.resize(); Fire.resize(); Mosaic.size(); Universe.layout(); Young.resize(); Film.resize(); Album.resize(); Wishes.resize();
  }, 180);
});

Nav.go(0, true);
