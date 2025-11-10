
function Book(id, title, author, pages, read) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function() {
    this.read = !this.read;
}

let myLibrary = [];
function addBookToLibrary(title, author, pages, read) {
    let id = crypto.randomUUID();
    let book = new Book(id, title, author, pages, read);
    myLibrary.push(book);
}

addBookToLibrary("Dune", "Frank Herbert", 688, true);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 384, false);
addBookToLibrary("1984", "George Orwell", 328, true);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 300, true);

function createCard(book) {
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
        displayBooks();
    });

    const btn = document.createElement('button');
    btn.textContent = '×';
    btn.className = "delete-book";

    btn.addEventListener('click',() => {
        deleteCard(book.id);
    });

    card.append(btn, title, author, pages, read);
    
    return card;
}

function deleteCard(bookId) {
    myLibrary = myLibrary.filter(book => book.id !== bookId);
    displayBooks();
}

function displayBooks() {
    const container = document.querySelector('.container');
    container.innerHTML = '';

    for (let i = 0; i < myLibrary.length; i++) {
        let book = myLibrary[i];
        const card = createCard(book);
        container.appendChild(card);
    }
    document.body.appendChild(container);

}

displayBooks();

let newBookBtn = document.querySelector('#new-book');
let newBookDialog = document.querySelector('#new-book-dialog');
let cancelBtn = document.querySelector('.cancel-btn');
let submitBtn = document.querySelector('.submit-btn');
let bookForm = document.querySelector('.book-form');
let deleteBtn = document.querySelector('.delete-book');

newBookBtn.addEventListener('click', () => {
    newBookDialog.showModal();
});

cancelBtn.addEventListener('click', () => {
    newBookDialog.close();
});

newBookDialog.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const read = document.getElementById('read').checked;

    addBookToLibrary(title, author, pages, read);

    newBookDialog.close();
    bookForm.reset();

    displayBooks();
});



