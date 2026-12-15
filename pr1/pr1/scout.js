function getBookRows() {
  return [...document.querySelectorAll("tr.book")];
}

function getRowByBookId(id) {
  return document.querySelector(`tr.book[data-id="${id}"]`);
}

function getAvailableTitles() {
  const rows = document.querySelectorAll('tr.book[data-available="true"] td:first-child');
  return [...rows].map(td => td.textContent);
}

function findByAuthor(text) {
  const rows = [...document.querySelectorAll("tr.book")];
  const found = rows.filter(r => r.querySelector(".author").textContent.toLowerCase().includes(text.toLowerCase()));
  return found.map(r => r.querySelector(".title").textContent);
}

function getRowFromButton(btn) {
  return btn.closest("tr.book");
}

function readBooks() {
  const rows = [...document.querySelectorAll("tr.book")];
  return rows.map(r => ({
    id: Number(r.dataset.id),
    title: r.querySelector(".title").textContent,
    author: r.querySelector(".author").textContent,
    year: Number(r.querySelector(".year").textContent),
    genre: r.querySelector(".genre").textContent,
    available: r.dataset.available === "true",
    rating: Number(r.querySelector(".rating").textContent)
  }));
}

// уровень B: getMyBookIds
function getMyBookIds() {
  const items = [...document.querySelectorAll("#my-list li")];
  return items.map(li => Number(li.dataset.bookId));
}
