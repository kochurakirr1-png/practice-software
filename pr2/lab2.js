// 2.1
document.querySelector("h1").textContent = "Библиотека колледжа";
document.getElementById("year").textContent = new Date().getFullYear();

const auth = document.getElementById("auth");
auth.textContent = "Здравствуйте, Анна!";
auth.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');

auth.textContent = "Здравствуйте, <b>Анна</b>!";
// textContent выводит теги как текст: <b>Анна</b> видно буквально
auth.innerHTML = "Здравствуйте, <b>Анна</b>!";
// innerHTML разбирает разметку: Анна становится жирной
auth.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');

// 2.2
console.log([...document.querySelectorAll("th[data-sort]")].map(th => th.dataset.sort));

document.querySelectorAll(".take").forEach(btn => {
  if (btn.disabled) {
    btn.title = "Книга выдана";
  } else {
    btn.title = "Взять книгу";
  }
});

const row6 = document.querySelector('tr.book[data-id="6"]');
row6.dataset.available = "true";
const btn6 = row6.querySelector(".take");
btn6.disabled = false;
btn6.textContent = "Взять";

// 2.2.B
const data = { ...document.querySelector("tr.book").dataset };
const fixed = {};
for (const key in data) {
  const v = data[key];
  if (v === "true") fixed[key] = true;
  else if (v === "false") fixed[key] = false;
  else if (v !== "" && !isNaN(Number(v))) fixed[key] = Number(v);
  else fixed[key] = v;
}
console.log(data, fixed);

// 2.3
document.querySelectorAll("tr.book").forEach(r => {
  if (parseFloat(r.querySelector(".rating").textContent) >= 4.5) r.classList.add("highlight");
});

const login = document.getElementById("login");
login.classList.remove("hidden");
login.classList.add("hidden");

const first = document.querySelector("tr.book");
console.log(first.classList.contains("highlight"), first.className);

const unavailable = document.querySelectorAll('tr.book[data-available="false"]');
unavailable.forEach(r => r.style.opacity = "0.5");
unavailable.forEach(r => r.style.removeProperty("opacity"));

// 2.3.B
const style = document.createElement("style");
style.textContent = ".odd { background: #f4f4f4 }";
document.head.append(style);
document.querySelectorAll("#books tbody tr").forEach((r, i) => {
  if (i % 2 === 0) r.classList.add("odd");
});

// 2.4
const myList = document.getElementById("my-list");
const add = (text, where) => {
  const li = document.createElement("li");
  li.textContent = text;
  where(li);
};
add("Гиперион", li => myList.append(li));
add("Война и мир", li => myList.prepend(li));
add("Собачье сердце", li => myList.firstElementChild.after(li));
myList.lastElementChild.remove();
add("Солярис", li => myList.children[1].replaceWith(li));

const tbody = document.querySelector("#books tbody");
const copy = tbody.rows[0].cloneNode(true);
copy.dataset.id = "7";
copy.querySelector(".title").textContent = "Копия";
tbody.append(copy);

// 2.4.B
myList.insertAdjacentHTML("beforebegin", "<p>before</p>");
myList.insertAdjacentHTML("afterbegin", "<li>afterbegin</li>");
myList.insertAdjacentHTML("beforeend", "<li>beforeend</li>");
myList.insertAdjacentHTML("afterend", "<p>after</p>");

// 2.5
function createRow(b) {
  const tr = document.createElement("tr");
  tr.className = "book";
  tr.dataset.id = b.id;
  tr.dataset.genre = b.genre;
  tr.dataset.available = b.available;

  [b.title, b.author, b.year, b.genre, b.rating].forEach((t, i) => {
    const td = document.createElement("td");
    td.className = ["title", "author", "year", "genre", "rating"][i];
    td.textContent = t;
    tr.append(td);
  });

  const td = document.createElement("td");
  const btn = document.createElement("button");
  btn.className = "take";
  btn.disabled = !b.available;
  if (b.available) btn.textContent = "Взять";
  else btn.textContent = "Выдана";
  td.append(btn);
  tr.append(td);
  return tr;
}

function renderCatalog(list) {
  tbody.replaceChildren();
  list.forEach(b => tbody.append(createRow(b)));
}

renderCatalog(books);
renderCatalog(books.filter(b => b.available));
renderCatalog(books.filter(b => b.genre === "Роман"));
renderCatalog([...books].sort((a, b) => b.year - a.year));
renderCatalog([]);
renderCatalog([{ id: 99, title: "<i>Тест</i>", author: "Автор", year: 2020, genre: "Роман", rating: 4.2, available: true }]);

// 2.5.B
function createRowB(b) {
  const tr = document.createElement("tr");
  tr.className = "book";
  tr.dataset.id = b.id;
  tr.dataset.genre = b.genre;
  tr.dataset.available = b.available;

  [b.title, b.author, b.year, b.genre].forEach((t, i) => {
    const td = document.createElement("td");
    td.className = ["title", "author", "year", "genre"][i];
    td.textContent = t;
    tr.append(td);
  });

  const tdRating = document.createElement("td");
  tdRating.className = "rating";
  tdRating.textContent = "★".repeat(Math.round(b.rating));
  tdRating.dataset.value = b.rating;
  if (b.rating >= 4.7) tdRating.classList.add("top");
  tr.append(tdRating);

  const td = document.createElement("td");
  const btn = document.createElement("button");
  btn.className = "take";
  btn.disabled = !b.available;
  if (b.available) btn.textContent = "Взять";
  else btn.textContent = "Выдана";
  td.append(btn);
  tr.append(td);
  return tr;
}

function renderCatalogB(list) {
  tbody.replaceChildren();
  list.forEach(b => tbody.append(createRowB(b)));
}

renderCatalogB(books);

// 2.6
function renderMyBooks(userId) {
  myList.replaceChildren();
  loans.filter(l => l.userId === userId && l.returnedAt === null).forEach(l => {
    const book = books.find(b => b.id === l.bookId);
    const li = document.createElement("li");
    li.textContent = book.title + " — взята " + l.takenAt;
    myList.append(li);
  });
}
renderMyBooks(1);
renderMyBooks(2);
renderMyBooks(99);

// 2.6.B
const h3 = document.createElement("h3");
h3.textContent = "История";
const history = document.createElement("ul");
history.id = "history";
myList.after(h3, history);

loans.filter(l => l.userId === 1 && l.returnedAt !== null).forEach(l => {
  const book = books.find(b => b.id === l.bookId);
  const li = document.createElement("li");
  li.textContent = book.title + " — " + "★".repeat(l.rating);
  history.append(li);
});
