document.body.addEventListener("click", () => console.log("BODY"));
document.querySelector("#books").addEventListener("click", () => console.log("books"));
document.querySelector("#books tbody").addEventListener("click", () => console.log("TBODY"));

document.querySelector("#catalog").addEventListener("click", () => console.log("catalog"));
document.querySelector("#catalog").addEventListener("click", () => console.log("catalog capture"), true);

document.body.addEventListener("click", () => console.log("BODY"));
document.querySelector("#books tbody").addEventListener("click", e => e.stopPropagation());
