{
  const tbody = document.querySelector("#books tbody");
  tbody.prepend(tbody.lastElementChild);

  const rows = [...tbody.children];
  rows.sort((a, b) => a.cells[0].textContent.localeCompare(b.cells[0].textContent, "ru"));
  tbody.replaceChildren(...rows);

  const tpl = document.createElement("template");
  tpl.innerHTML = "<li></li>";
  const myList = document.getElementById("my-list");
  ["Книга 1", "Книга 2"].forEach(title => {
    const li = tpl.content.cloneNode(true);
    li.querySelector("li").textContent = title;
    myList.append(li);
  });

  const loginBtn = document.getElementById("login-btn");
  const loginForm = document.getElementById("login");

  loginBtn.addEventListener("click", () => {
    loginForm.classList.toggle("hidden");
    if (loginForm.classList.contains("hidden")) loginBtn.textContent = "Войти";
    else loginBtn.textContent = "Закрыть";
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") loginForm.classList.add("hidden");
  });

  const h1 = document.querySelector("h1");
  function onClick1() { console.log("1"); }
  function onClick2() { console.log("2"); }
  h1.addEventListener("click", onClick1);
  h1.addEventListener("click", onClick2);
  h1.removeEventListener("click", onClick1);

  document.addEventListener("click", e => {
    console.log(e.type, e.target.tagName, e.clientX, e.clientY);
  });
}
