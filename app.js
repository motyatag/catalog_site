const movies = [
  {
    id: 1,
    title: "Начало",
    short: "Вор, который крадёт идеи из снов, получает шанс искупить прошлое — но задача почти невозможна.",
    long: "Дом Кобб умеет проникать в чужие сны и выносить оттуда секреты. Ему предлагают «последний заказ»: не украсть, а внедрить мысль в подсознание человека. Чем глубже уровни сна, тем труднее отличить реальность от иллюзии.",
    year: 2010,
    genre: "Фантастика / Триллер",
    duration: "148 мин",
    img: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
  },
  {
    id: 2,
    title: "Интерстеллар",
    short: "Земля угасает, и команда астронавтов ищет новый дом для человечества за пределами Солнечной системы.",
    long: "Пилот Купер присоединяется к экспедиции через «червоточину», чтобы найти пригодную для жизни планету. На пути — жестокая физика космоса, моральные выборы и время, которое течёт по-разному.",
    year: 2014,
    genre: "Фантастика / Драма",
    duration: "169 мин",
    img: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
  },
  {
    id: 3,
    title: "Матрица",
    short: "Хакер узнаёт, что привычный мир — симуляция, и ему предстоит выбрать сторону в войне за реальность.",
    long: "Нео встречает Морфеуса и узнаёт правду о Матрице. Освободившись от иллюзии, он становится ключом к борьбе людей против машин — но сначала ему придётся понять правила этого мира.",
    year: 1999,
    genre: "Фантастика / Боевик",
    duration: "136 мин",
    img: "https://upload.wikimedia.org/wikipedia/en/d/db/The_Matrix.png",
  },
  {
    id: 4,
    title: "Унесённые призраками",
    short: "Девочка попадает в мир духов и должна спасти родителей, превратившихся в свиней.",
    long: "Тихиро оказывается в загадочном городе, где правит Юбаба. Чтобы выжить и вернуть родителей, ей нужно работать в бане для духов и не потерять себя.",
    year: 2001,
    genre: "Анимация / Фэнтези",
    duration: "125 мин",
    img: "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png",
  },
  {
    id: 5,
    title: "Паразиты",
    short: "Бедная семья шаг за шагом внедряется в жизнь богатого дома — и всё выходит из-под контроля.",
    long: "Кимы получают работу у обеспеченной семьи Пак, подменяя друг друга «рекомендациями». Но в доме есть тайны, которые ломают тщательно выстроенный план.",
    year: 2019,
    genre: "Триллер / Драма",
    duration: "132 мин",
    img: "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png",
  },
  {
    id: 6,
    title: "Отель «Гранд Будапешт»",
    short: "Консьерж и его помощник оказываются в центре авантюры с наследством, картиной и погонями.",
    long: "В вымышленной стране между войнами консьерж Густав и юный Зеро попадают в историю с убийством, наследством и картиной. Всё — в фирменном стиле Уэса Андерсона.",
    year: 2014,
    genre: "Комедия / Приключения",
    duration: "100 мин",
    img: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Grand_Budapest_Hotel.png",
  },
];

const grid = document.getElementById("grid");
const counter = document.getElementById("counter");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalMeta = document.getElementById("modalMeta");
const closeBtn = document.getElementById("closeBtn");

let lastFocusedElement = null;

function renderCards(items) {
  grid.innerHTML = items
    .map(
      (m) => `
      <article class="card">
        <img class="card__img" src="${m.img}" alt="Постер: ${escapeHtml(m.title)}" loading="lazy" />
        <div class="card__body">
          <h3 class="card__title">${escapeHtml(m.title)}</h3>
          <p class="card__desc">${escapeHtml(m.short)}</p>

          <div class="card__meta">
            <span class="chip">${escapeHtml(m.genre)}</span>
            <span class="chip">${m.year}</span>
            <span class="chip">${escapeHtml(m.duration)}</span>
          </div>

          <button class="btn" type="button" data-id="${m.id}">Подробнее</button>
        </div>
      </article>
    `
    )
    .join("");

  counter.textContent = `Всего карточек: ${items.length}`;
}

function openModal(movie) {
  lastFocusedElement = document.activeElement;

  modalImg.src = movie.img;
  modalImg.alt = `Постер: ${movie.title}`;
  modalTitle.textContent = movie.title;
  modalText.textContent = movie.long;

  modalMeta.innerHTML = `
    <span class="chip">${escapeHtml(movie.genre)}</span>
    <span class="chip">${movie.year}</span>
    <span class="chip">${escapeHtml(movie.duration)}</span>
  `;

  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}

function closeModal() {
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const movie = movies.find((m) => m.id === id);
  if (movie) openModal(movie);
});

closeBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
    closeModal();
  }
});

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

renderCards(movies);