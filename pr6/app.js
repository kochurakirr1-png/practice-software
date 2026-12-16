const $tbody = $("#books tbody");
const $thead = $("#books thead");
const $q = $('#search-form [name="q"]');
const $genre = $('#search-form [name="genre"]');
const $auth = $("#auth");
const $loginForm = $("#login-form");
const $loginError = $("#login-error");
const $addForm = $("#add-form");
const $addError = $("#add-error");
const $myList = $("#my-list");

const library = new Library();
const state = { query: "", genre: "", sortKey: "", sortDir: 1 };

function createRow(book) {
  let btnText = "Выдана";
  if (book.available) btnText = "Взять";

  const $tr = $("<tr>", {
    class: "book",
    "data-id": book.id,
    "data-genre": book.genre,
    "data-available": String(book.available)
  });

  const classes = ["title", "author", "year", "genre", "rating"];
  const values = [book.title, book.author, book.year, book.genre, book.rating];
  values.forEach((text, i) => {
    $tr.append($("<td>", { class: classes[i] }).text(text));
  });

  const $btn = $("<button>", { class: "take", text: btnText }).prop("disabled", !book.available);
  $tr.append($("<td>").append($btn));
  return $tr;
}

function renderCatalog(list) {
  $tbody.empty();
  list.forEach(b => $tbody.append(createRow(b)));
}

function renderAuth() {
  $auth.empty();
  if (library.currentUser) {
    $auth.text("Здравствуйте, " + library.currentUser.name + "! ");
    $auth.append($("<button>", { text: "Выйти" }).on("click", () => {
      library.logout();
      renderAuth();
      refresh();
    }));
  } else {
    $auth.append($("<button>", { id: "login-btn", text: "Войти" }).on("click", () => {
      $loginForm.toggleClass("hidden");
    }));
  }
}

function renderMyBooks() {
  $myList.empty();
  if (library.currentUser) {
    library.getActiveLoans(library.currentUser.id).forEach(loan => {
      const book = library.books.find(b => b.id === loan.bookId);
      const $li = $("<li>").text(book.title + " — взята " + loan.takenAt + " ");

      $li.append($("<button>", { text: "Вернуть" }).on("click", () => {
        act(() => library.returnBook(loan.id));
      }));

      const $select = $("<select>");
      [1, 2, 3, 4, 5].forEach(n => {
        $select.append($("<option>", { value: n, text: "★".repeat(n) }));
      });
      $select.on("change", () => act(() => library.rateLoan(loan.id, $select.val())));
      $li.append($select);

      $myList.append($li);
    });
  }
  renderHistory();
}

function renderHistory() {
  let $history = $("#history");
  if (!$history.length) {
    $history = $("<ul>", { id: "history" });
    $myList.after($history);
  }
  $history.empty();
  if (!library.currentUser) return;

  library.getHistory(library.currentUser.id).forEach(loan => {
    const book = library.books.find(b => b.id === loan.bookId);
    let stars = "";
    if (loan.rating) stars = "★".repeat(loan.rating);
    $history.append($("<li>").text(book.title + " — " + stars));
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

$q.on("input", e => {
  state.query = e.target.value;
  refresh();
});

$genre.on("change", e => {
  state.genre = e.target.value;
  refresh();
});

$("#search-form").on("submit", e => e.preventDefault());

$thead.on("click", "th[data-sort]", e => {
  const key = $(e.currentTarget).data("sort");
  if (state.sortKey === key) state.sortDir = -state.sortDir;
  else {
    state.sortKey = key;
    state.sortDir = 1;
  }
  refresh();
});

$tbody.on("click", ".take", e => {
  const id = Number($(e.currentTarget).closest("tr").data("id"));
  act(() => library.takeBook(id));
});

$loginForm.on("submit", e => {
  e.preventDefault();
  $loginError.text("");
  const data = {};
  for (const [key, value] of new FormData(e.currentTarget)) {
    data[key] = value;
  }
  try {
    library.login(data.login, data.password);
    $loginForm.addClass("hidden").get(0).reset();
    renderAuth();
    refresh();
  } catch (err) {
    $loginError.text(err.message);
  }
});

$addForm.on("submit", e => {
  e.preventDefault();
  $addError.text("");
  const data = {};
  for (const [key, value] of new FormData(e.currentTarget)) {
    data[key] = value;
  }
  try {
    library.addBook(data);
    e.currentTarget.reset();
    refresh();
  } catch (err) {
    $addError.text(err.message);
  }
});

$(window).on("resize", () => {
  console.log(window.innerWidth);
});

let prevTitle = document.title;
$(document).on("visibilitychange", () => {
  if (document.hidden) document.title = "Вернись";
  else document.title = prevTitle;
});

async function init() {
  try {
    await library.load();
    refresh();
  } catch (e) {
    $("body").text("Не удалось загрузить данные: " + e.message);
  }
}

init();
