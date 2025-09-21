"use strict";

const closeForm = document.querySelector(".close-btn");
const addBook = document.querySelector(".add-btn");
const modalForm = document.querySelector(".book-form-container");
const body = document.querySelector("body");
const saveBook = document.querySelector(".btn-form--save");
const card = document.querySelector(".card");

// Book form
// const bookTitle = document.querySelector(".book-title").value;
// const bookAuthor = document.querySelector(".author").value;
// const bookPageNumber = document.querySelector(".page-number").value;
// const bookStatus = document.querySelector(".check-status").checked;

const form = document.querySelector("#bookForm");

console.log(form);

// closeForm.addEventListener("click", () => {
//   modalForm.style = "display:none";
//   console.log("hi");
// });

addBook.addEventListener("click", () => {
  modalForm.style = "display:flex";
});

modalForm.addEventListener("click", (e) => {
  if (e.target === modalForm || e.target === closeForm) {
    modalForm.style.display = "none";
  }
});

// Library

let myLibrary = [];

class Book {
  constructor(title, author, pages, read) {
    // the constructor
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }
}
function addBookToLibrary(title, author, pages, read) {
  // take params, create a book then store it in the array
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  console.log("✅ Book added: ", newBook);
  console.log("📕nLibrary:", myLibrary);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const bookTitle = document.getElementById("title").value;
  const bookAuthor = document.getElementById("author").value;
  const bookPageNumber = document.getElementById("pages").value;
  const bookStatus = document.getElementById("read").checked;

  //   addBook
  addBookToLibrary(bookTitle, bookAuthor, bookPageNumber, bookStatus);

  // clear form after saving
  form.reset();
  //   card.style.display = "block";

  renderLibrary();
});

console.log(myLibrary);

// updating the UI
function renderLibrary() {
  const container = document.getElementById("container");
  const template = document.querySelector(".card.template");

  // remove old cards but keep the template
  container
    .querySelectorAll(".card:not(.template)")
    .forEach((card) => card.remove());

  myLibrary.forEach((book) => {
    const card = template.cloneNode(true);
    card.classList.remove("template");

    // populate the content
    card.querySelector(".book-title").textContent = book.title;
    card.querySelector(
      ".author"
    ).innerHTML = `<strong>Author:</strong> ${book.author}`;
    card.querySelector(
      ".pages"
    ).innerHTML = `<strong>Pages:</strong> ${book.pages}`;
    card.querySelector(".status-mode").textContent = book.read
      ? "Read ✅"
      : "Not Read ❌";

    // button functionality
    const toggleBtn = card.querySelector(".btn-read-unread");
    toggleBtn.textContent = book.read ? "unread" : "Read";
    toggleBtn.addEventListener("click", () => {
      book.read = !book.read;
      renderLibrary(); // reenter to update status
    });

    let removeBtn = card.querySelector(".btn-remove");

    removeBtn.addEventListener("click", () => {
      // remove this book from the library by it's id
      myLibrary = myLibrary.filter((b) => b.id !== book.id);
      renderLibrary();
    });

    // append card
    container.appendChild(card);
  });
}
