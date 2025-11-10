class Book {
    constructor(id, title, author, pages, read) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
    }

    toggleRead() {
        this.read = !this.read;
    }
};

class Library {
    constructor() {
        this.myLibrary = [];
    }

    addBookToLibrary(title, author, pages, read) {
        const id = crypto.randomUUID();
        const book = new Book(id, title, author, pages, read);
        this.myLibrary.push(book);
        return book;
    }

    deleteCard(bookId) {
        this.myLibrary = this.myLibrary.filter(book => book.id !== bookId);
        // displayBooks();
    }
}

class LibraryUi {
    constructor(library) {
        this.library = library;
        this.init();
    }

    init() {
        this.setupListeners();
        this.displayBooks();
    }

    setupListeners() {
        const newBookBtn = document.querySelector('#new-book');
        const newBookDialog = document.querySelector('#new-book-dialog');
        const cancelBtn = document.querySelector('.cancel-btn');
        const submitBtn = document.querySelector('.submit-btn');
        const bookForm = document.querySelector('.book-form');
        const deleteBtn = document.querySelector('.delete-book');

        newBookBtn.addEventListener('click', () => {
            newBookDialog.showModal();
        });

        cancelBtn.addEventListener('click', () => {
            newBookDialog.close();
        });

        const title = document.getElementById('title');
        const author = document.getElementById('author');
        const pages = document.getElementById('pages');
        [title, author, pages].forEach(input => {
            input.addEventListener('input', () => input.setCustomValidity(''));
        });

        newBookDialog.addEventListener('submit', (event) => {
            event.preventDefault();

            // const title = document.getElementById('title').value;
            // const author = document.getElementById('author').value;
            // const pages = document.getElementById('pages').value;
            const read = document.getElementById('read').checked;
            const title = document.getElementById('title');
            const author = document.getElementById('author');
            const pages = document.getElementById('pages');

            [title, author, pages].forEach(el => el.setCustomValidity(''));


            if (!title.value.trim()) {
                title.setCustomValidity('The book title must be filled');
            } else {
                title.setCustomValidity('');
            }
            if (!author.value.trim()) {
                author.setCustomValidity('The book author must be filled');
            }
            if (!pages.value.trim()) {
                pages.setCustomValidity('The book pages number must be filled');
            } else if (isNaN(pages.value)) {
                pages.setCustomValidity('The pages field must be a number!');
            }

            if (!bookForm.reportValidity()) {
                return;
            } 

            this.library.addBookToLibrary(title.value, author.value, pages.value, read);

            newBookDialog.close();
            bookForm.reset();
            this.displayBooks();
        });
    }

    displayBooks() {
        const container = document.querySelector('.container');
        container.innerHTML = '';

        this.library.myLibrary.forEach(book => {
            const card = this.createCard(book);
            container.appendChild(card);
        });
    }

    createCard(book) {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.id = book.id;

        const title = document.createElement('h1');
        title.textContent = '"' + book.title + '"';
        const author = document.createElement('h2');
        author.textContent = "by " + book.author;
        const pages = document.createElement('h3');
        pages.textContent = book.pages + "pg";

        const read = document.createElement('button');
        read.className = 'toggle-read';
        read.textContent = book.read ? "✓ Already read" : "✗ Not read yet";
        read.style.color = book.read ? 'white' : 'rgb(133, 53, 159)';
        read.style.border = book.read ? 'none' : '2px solid rgb(133, 53, 159)';
        read.style.backgroundColor = book.read ? '#5357b6c3' : 'white';
        read.addEventListener('click', () => {
            book.toggleRead();
            this.displayBooks();
        });

        const btn = document.createElement('button');
        btn.textContent = '×';
        btn.className = "delete-book";

        btn.addEventListener('click',() => {
            this.library.deleteCard(book.id);
            this.displayBooks();
        });

        card.append(btn, title, author, pages, read);
        
        return card;
    }
}

const myLibrary = new Library();
const libraryUi = new LibraryUi(myLibrary);

myLibrary.addBookToLibrary("Dune", "Frank Herbert", 688, true);
myLibrary.addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 384, false);
myLibrary.addBookToLibrary("1984", "George Orwell", 328, true);
myLibrary.addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 300, true);

libraryUi.displayBooks();



