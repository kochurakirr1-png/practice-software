const res = await fetch("seed.json");
const data = await res.json();
console.log(res.status, res.ok, data.books.length, data.users.map(u => u.login));

const r2 = await fetch("nothing.json");
console.log(r2.status, r2.ok);

try {
  await fetch("http://localhost:9/x.json");
} catch (e) {
  console.log(e.name);
}
