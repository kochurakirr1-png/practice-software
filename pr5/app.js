const tbody = document.querySelector("#books tbody");
const qInput = document.querySelector('#search-form [name="q"]');
const genreSelect = document.querySelector('#search-form [name="genre"]');
const thead = document.querySelector("#books thead");
const authEl = document.getElementById("auth");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const addForm = document.getElementById("add-form");
const addError = document.getElementById("add-error");
const myList = document.getElementById("my-list");

const library = new Library();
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
  td.append(btn);
  tr.append(td);
  return tr;
}

function renderCatalog(list) {
  tbody.replaceChildren();
  list.forEach(b => tbody.append(createRow(b)));
}

function renderAuth() {
  authEl.replaceChildren();
  if (library.currentUser) {
    authEl.textContent = "Здравствуйте, " + library.currentUser.name + "! ";
    const btn = document.createElement("button");
    btn.textContent = "Выйти";
    btn.addEventListener("click", () => {
      library.logout();
      renderAuth();
      refresh();
    });
    authEl.append(btn);
  } else {
    const btn = document.createElement("button");
    btn.id = "login-btn";
    btn.textContent = "Войти";
    btn.addEventListener("click", () => loginForm.classList.toggle("hidden"));
    authEl.append(btn);
  }
}

function renderMyBooks() {
  myList.replaceChildren();
  if (library.currentUser) {
    library.getActiveLoans(library.currentUser.id).forEach(loan => {
      const book = library.books.find(b => b.id === loan.bookId);
      const li = document.createElement("li");
      li.textContent = book.title + " — взята " + loan.takenAt + " ";

      const btn = document.createElement("button");
      btn.textContent = "Вернуть";
      btn.addEventListener("click", () => act(() => library.returnBook(loan.id)));
      li.append(btn);

      const select = document.createElement("select");
      [1, 2, 3, 4, 5].forEach(n => {
        const opt = document.createElement("option");
        opt.value = n;
        opt.textContent = "★".repeat(n);
        select.append(opt);
      });
      select.addEventListener("change", () => act(() => library.rateLoan(loan.id, select.value)));
      li.append(select);

      myList.append(li);
    });
  }
  renderHistory();
}

function renderHistory() {
  let history = document.getElementById("history");
  if (!history) {
    history = document.createElement("ul");
    history.id = "history";
    myList.after(history);
  }
  history.replaceChildren();
  if (!library.currentUser) return;
  library.getHistory(library.currentUser.id).forEach(loan => {
    const book = library.books.find(b => b.id === loan.bookId);
    const li = document.createElement("li");
    let stars = "";
    if (loan.rating) stars = "★".repeat(loan.rating);
    li.textContent = book.title + " — " + stars;
    history.append(li);
  });
}

function showMessage(text) {
  alert(text);
}

function act(fn) {
  try {
    fn();
    refresh();
  } catch (e) {
    showMessage(e.message);
  }
}

function refresh() {
  renderCatalog(library.find(state));
  renderAuth();
  renderMyBooks();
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

tbody.addEventListener("click", e => {
  const btn = e.target.closest(".take");
  if (!btn) return;
  const row = btn.closest("tr.book");
  act(() => library.takeBook(Number(row.dataset.id)));
});

loginForm.addEventListener("submit", e => {
  e.preventDefault();
  loginError.textContent = "";
  const data = {};
  for (const [key, value] of new FormData(loginForm)) {
    data[key] = value;
  }
  try {
    library.login(data.login, data.password);
    loginForm.classList.add("hidden");
    loginForm.reset();
    renderAuth();
    refresh();
  } catch (err) {
    loginError.textContent = err.message;
  }
});

addForm.addEventListener("submit", e => {
  e.preventDefault();
  addError.textContent = "";
  const data = {};
  for (const [key, value] of new FormData(addForm)) {
    data[key] = value;
  }
  try {
    library.addBook(data);
    addForm.reset();
    refresh();
  } catch (err) {
    addError.textContent = err.message;
  }
});

window.addEventListener("resize", () => {
  console.log(window.innerWidth);
});

let prevTitle = document.title;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) document.title = "Вернись";
  else document.title = prevTitle;
});

async function init() {
  try {
    await library.load();
    refresh();
  } catch (e) {
    document.body.textContent = "Не удалось загрузить данные: " + e.message;
  }
}

init();
