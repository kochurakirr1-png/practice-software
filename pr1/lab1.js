// 1.1
console.log(location.href);
console.log(location.pathname.split("/").pop());
console.log(navigator.language);
console.log(window.innerWidth, window.innerHeight);
console.log(navigator.onLine);

const name = prompt("Как вас зовут?");
console.log(name === null ? "Аноним" : name);

setTimeout(() => {
  location.hash = "#my";
  setTimeout(() => {
    location.hash = "#catalog";
  }, 3000);
}, 3000);

// уровень B: секундомер
let sec = 0;
const timerId = setInterval(() => {
  sec++;
  console.log("Вы на странице " + sec + " с");
  if (sec === 10) {
    clearInterval(timerId);
  }
}, 1000);

// 1.2
const nav = document.querySelector("nav");
const myList = document.getElementById("my-list");
const my = document.getElementById("my");
const main = document.querySelector("main");

// childNodes — все дочерние узлы (элементы, текст, переносы строк).
// children — только дочерние элементы.
console.log(nav.childNodes.length, nav.children.length);
console.log(myList.childNodes.length, myList.children.length);
console.log(my.childNodes.length, my.children.length);
console.log(main.childNodes.length, main.children.length);

console.log(myList.firstChild.nodeType);
console.log(myList.lastChild.nodeType);

// уровень B: countNodes
function countNodes(node) {
  const result = {};
  result[node.nodeType] = 1;
  for (const child of node.childNodes) {
    const sub = countNodes(child);
    for (const type in sub) {
      result[type] = (result[type] || 0) + sub[type];
    }
  }
  return result;
}
console.log(countNodes(document.body));

// 1.3
const table = document.getElementById("books");
const tbody = table.tBodies[0];

console.log(tbody.rows[2].cells[1].textContent);

for (const row of tbody.rows) {
  console.log(row.cells[0].textContent + " — " + row.cells[2].textContent);
}

console.log(tbody.lastElementChild.cells[0].textContent);

let row = tbody.firstElementChild;
while (row) {
  console.log(row.dataset.id);
  row = row.nextElementSibling;
}

// уровень B: минимальный год
let minRow = tbody.rows[0];
for (let i = 0; i < tbody.rows.length; i++) {
  let r = tbody.rows[i];
  if (Number(r.cells[2].textContent) < Number(minRow.cells[2].textContent)) {
    minRow = r;
  }
}
console.log(minRow.cells[0].textContent + " (" + minRow.cells[2].textContent + ")");

// 1.4
const titles = [...document.querySelectorAll("tr.book td:first-child")].map(td => td.textContent);
console.log(titles);

console.log(document.querySelectorAll('tr.book[data-available="true"]').length);

const issued = [...document.querySelectorAll('tr.book[data-available="false"] td:first-child')].map(td => td.textContent);
console.log(issued);

console.log(document.querySelectorAll('tr.book[data-genre="Фантастика"]'));

const bulgakov = [...document.querySelectorAll("tr.book")]
  .filter(r => r.querySelector(".author").textContent.includes("Булгаков"))
  .map(r => r.querySelector(".title").textContent);
console.log(bulgakov);

console.log(document.querySelector("#books tbody tr:last-child"));
console.log(document.querySelectorAll("#books tbody tr:nth-child(even)"));
console.log(document.querySelectorAll("th[data-sort]"));
console.log(document.querySelectorAll('a[href^="#"]'));
console.log(document.querySelectorAll("#add-form [required]"));

// уровень B: titlesByGenre
function titlesByGenre(genre) {
  const rows = document.querySelectorAll(`tr.book[data-genre="${genre}"] td:first-child`);
  return [...rows].map(td => td.textContent);
}
console.log(titlesByGenre("Роман"));
console.log(titlesByGenre("Фантастика"));
console.log(titlesByGenre("Повесть"));

// 1.5 — способ 1
document.querySelector("#books tbody").innerHTML = "";
console.log(document.getElementsByName("book").length === 0);

// 1.5 — способ 2 (после F5)
const tbody2 = document.querySelector("#books tbody");
while (tbody2.firstElementChild) {
  tbody2.firstElementChild.remove();
}
console.log(document.getElementsByName("book").length === 0);
