class Library {
  constructor({ books, users, loans }) {
    this.books = books;
    this.users = users;
    this.loans = loans;
    this.currentUser = null;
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
  }

  getActiveLoans(userId) {
    return this.loans.filter(l => l.userId === userId && l.returnedAt === null);
  }
}
