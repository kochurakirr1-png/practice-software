const tbody = document.querySelector("#books tbody");
const qInput = document.querySelector('#search-form [name="q"]');
const genreSelect = document.querySelector('#search-form [name="genre"]');
const thead = document.querySelector("#books thead");
const myList = document.getElementById("my-list");

const library = new Library({ books, users, loans });
library.currentUser = users[0];

const state = { query: "", genre: "", sortKey: "", sortDir: 1 };

function createRow(book) {
  const tr = document.createElement("tr");
  tr.className = "book";
  tr.dataset.id = book.id;
  tr.dataset.genre = book.genre;
  tr.dataset.available = book.available;

  [book.title, book.author, book.year, book.genre, book.rating].forEach((text, i) => {
    const td = document.createElement("td");
    td.className = ["title", "author", "year", "genre", "rating"][i];
    td.textContent = text;
    tr.append(td);
  });

  const td = document.createElement("td");
  const btn = document.createElement("button");
  btn.className = "take";
  btn.disabled = !book.available;
  if (book.available) btn.textContent = "Взять";
  else btn.textContent = "Выдана";
  btn.addEventListener("click", () => take(book.id));
  td.append(btn);
  tr.append(td);
  return tr;
}

function renderCatalog(list) {
  tbody.replaceChildren();
  list.forEach(b => tbody.append(createRow(b)));
}

function renderMyBooks() {
  myList.replaceChildren();
  library.getActiveLoans(library.currentUser.id).forEach(loan => {
    const book = library.books.find(b => b.id === loan.bookId);
    const li = document.createElement("li");
    li.textContent = book.title + " — взята " + loan.takenAt;
    myList.append(li);
  });
}

function refresh() {
  renderCatalog(library.find(state));
  renderMyBooks();
}

function take(bookId) {
  try {
    library.takeBook(bookId);
    refresh();
  } catch (e) {
    alert(e.message);
  }
}

qInput.addEventListener("input", e => {
  state.query = e.target.value;
  refresh();
});

genreSelect.addEventListener("change", e => {
  state.genre = e.target.value;
  refresh();
});

document.querySelector("#search-form").addEventListener("submit", e => {
  e.preventDefault();
});

thead.addEventListener("click", e => {
  const th = e.target.closest("th[data-sort]");
  if (!th) return;
  const key = th.dataset.sort;
  if (state.sortKey === key) state.sortDir = -state.sortDir;
  else {
    state.sortKey = key;
    state.sortDir = 1;
  }
  refresh();
});

refresh();
