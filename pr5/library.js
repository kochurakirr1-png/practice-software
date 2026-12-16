class Library {
  constructor({ books = [], users = [], loans = [] } = {}) {
    this.books = books;
    this.users = users;
    this.loans = loans;
    this.currentUser = null;
  }

  async load() {
    const saved = localStorage.getItem("library");
    if (saved) {
      const data = JSON.parse(saved);
      this.books = data.books;
      this.users = data.users;
      this.loans = data.loans;
      this.currentUser = null;
      if (data.currentUserId) {
        this.currentUser = this.users.find(u => u.id === data.currentUserId);
      }
      return;
    }

    const res = await fetch("seed.json");
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    this.books = data.books;
    this.users = data.users;
    this.loans = data.loans;
  }

  save() {
    let currentUserId = null;
    if (this.currentUser) currentUserId = this.currentUser.id;
    localStorage.setItem("library", JSON.stringify({
      books: this.books,
      users: this.users,
      loans: this.loans,
      currentUserId: currentUserId
    }));
  }

  find({ query = "", genre = "", sortKey = "", sortDir = 1 } = {}) {
    const q = query.toLowerCase();
    let list = this.books.filter(b =>
      (b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)) &&
      (genre === "" || b.genre === genre)
    );

    list = [...list];
    if (sortKey) {
      list.sort((a, b) => {
        const x = a[sortKey];
        const y = b[sortKey];
        let cmp;
        if (typeof x === "number") cmp = x - y;
        else cmp = String(x).localeCompare(String(y), "ru");
        return cmp * sortDir;
      });
    }
    return list;
  }

  takeBook(bookId) {
    if (!this.currentUser) throw new Error("Войдите, чтобы взять книгу");
    const book = this.books.find(b => b.id === bookId);
    if (!book) throw new Error("Книга не найдена");
    if (!book.available) throw new Error("Книга уже выдана");

    let maxId = 0;
    if (this.loans.length) maxId = Math.max(...this.loans.map(l => l.id));
    this.loans.push({
      id: maxId + 1,
      bookId: book.id,
      userId: this.currentUser.id,
      takenAt: new Date().toISOString().slice(0, 10),
      returnedAt: null,
      rating: null
    });
    book.available = false;
    this.save();
  }

  getActiveLoans(userId) {
    return this.loans.filter(l => l.userId === userId && l.returnedAt === null);
  }

  login(login, password) {
    const user = this.users.find(u => u.login === login && u.password === password);
    if (!user) throw new Error("Неверный логин или пароль");
    this.currentUser = user;
    this.save();
  }

  logout() {
    this.currentUser = null;
    this.save();
  }

  addBook(data) {
    const title = data.title.trim();
    const author = data.author.trim();
    const year = Number(data.year);
    const genre = data.genre;

    if (title.length < 2) throw new Error("Название слишком короткое");
    if (!author) throw new Error("Укажите автора");
    if (!Number.isInteger(year) || year < 1450 || year > 2026) throw new Error("Неверный год");
    if (!["Роман", "Фантастика", "Повесть"].includes(genre)) throw new Error("Неверный жанр");

    let maxId = 0;
    if (this.books.length) maxId = Math.max(...this.books.map(b => b.id));
    this.books.push({
      id: maxId + 1,
      title,
      author,
      year,
      genre,
      rating: 0,
      available: true
    });
    this.save();
  }

  getHistory(userId) {
    return this.loans.filter(l => l.userId === userId && l.returnedAt !== null);
  }

  returnBook(loanId) {
    const loan = this.loans.find(l => l.id === loanId);
    if (!loan) throw new Error("Выдача не найдена");
    if (loan.returnedAt) throw new Error("Книга уже возвращена");

    loan.returnedAt = new Date().toISOString().slice(0, 10);
    const book = this.books.find(b => b.id === loan.bookId);
    if (book) book.available = true;
    this.save();
  }

  rateLoan(loanId, rating) {
    const loan = this.loans.find(l => l.id === loanId);
    if (!loan) throw new Error("Выдача не найдена");
    loan.rating = Number(rating);
    this.save();
  }
}
