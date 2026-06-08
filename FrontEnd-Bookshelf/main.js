document.addEventListener("DOMContentLoaded", () => {
  const bookshelf = [];
  const RENDER_EVENT = "RENDER_EVENT";
  const render = new Event(RENDER_EVENT);
  const SAVE_TO_LOCAL = "SAVE_TO_LOCAL";
  const save_to_local = new Event(SAVE_TO_LOCAL);
  const STORAGE_KEY = "BOOKSHELF_APPS";

  if (typeof localStorage !== "undefined") {
    const books = getToLocalStorage();
    bookshelf.length = 0;
    bookshelf.push(...books);
  }

  const formAddBook = document.getElementById("bookForm");
  const containerBookIncomplete = document.getElementById("incompleteBookList");
  const containerBookComplete = document.getElementById("completeBookList");

  function addMyBook() {
    const book = getBook();
    bookshelf.push(book);
    document.dispatchEvent(render);
    document.dispatchEvent(save_to_local);
  }

  function generateIdBook() {
    return new Date().getTime();
  }

  formAddBook.addEventListener("submit", (e) => {
    e.preventDefault();
    addMyBook();
    e.target.reset();
  });

  document.addEventListener(RENDER_EVENT, () => {
    containerBookIncomplete.innerText = "";
    containerBookComplete.innerText = "";

    bookshelf.forEach((book) => {
      const bookElement = renderBook(book);
      if (book.isComplete) {
        containerBookComplete.append(bookElement);
      } else {
        containerBookIncomplete.append(bookElement);
      }
    });
  });

  document.addEventListener(SAVE_TO_LOCAL, () => {
    setToLocalStorage();
  });

  function switchStatus(id) {
    const index = findIndex(id);
    const { isComplete } = bookshelf[index];
    bookshelf[index] = { ...bookshelf[index], isComplete: !isComplete };
    document.dispatchEvent(render);
    document.dispatchEvent(save_to_local);
  }

  function deleteBook(id) {
    const index = findIndex(id);
    bookshelf.splice(index, 1);
    document.dispatchEvent(render);
    document.dispatchEvent(save_to_local);
  }

  function findIndex(id) {
    return bookshelf.findIndex((book) => book.id === id);
  }

  function setToLocalStorage() {
    localStorage.setItem("books", JSON.stringify(bookshelf));
  }

  function getToLocalStorage() {
    const books = localStorage.getItem("books");
    const booksParse = JSON.parse(books);
    return booksParse || [];
  }

  function renderBook(book) {
    const { id, title, author, year, isComplete } = book;

    const deTitle = document.createElement("h3");
    deTitle.innerText = title;
    deTitle.setAttribute("data-testid", "bookItemTitle");

    const deAuthor = document.createElement("p");
    deAuthor.innerText = `Author: ${author}`;
    deAuthor.setAttribute("data-testid", "bookItemAuthor");

    const deYear = document.createElement("p");
    deYear.innerText = `Year: ${year}`;
    deYear.setAttribute("data-testid", "bookItemYear");

    const containerInfo = document.createElement("div");
    containerInfo.append(deAuthor, deYear);

    const buttonStatus = document.createElement("button");
    buttonStatus.innerText = isComplete ? "Belum" : "Selesai";
    buttonStatus.setAttribute("data-testid", "bookItemIsCompleteButton");
    buttonStatus.addEventListener("click", (e) => {
      e.preventDefault();
      switchStatus(id);
    });

    const buttonEdit = document.createElement("button");
    buttonEdit.innerText = "Edit";
    buttonEdit.setAttribute("data-testid", "bookItemEditButton");
    buttonEdit.addEventListener("click", () => {
      const editForm = document.createElement("form");
      editForm.setAttribute("data-testid", "bookEditForm");

      const titleInput = document.createElement("input");
      titleInput.type = "text";
      titleInput.value = title;
      titleInput.required = true;

      const authorInput = document.createElement("input");
      authorInput.type = "text";
      authorInput.value = author;
      authorInput.required = true;

      const yearInput = document.createElement("input");
      yearInput.type = "number";
      yearInput.value = year;
      yearInput.required = true;

      const submitButton = document.createElement("button");
      submitButton.innerText = "Save Changes";

      editForm.append(titleInput, authorInput, yearInput, submitButton);

      const bookItemContainer = document.querySelector(`#bookItem-${book.id}`);
      bookItemContainer.innerHTML = "";
      bookItemContainer.appendChild(editForm);

      editForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const updatedTitle = titleInput.value;
        const updatedAuthor = authorInput.value;
        const updatedYear = parseInt(yearInput.value, 10);

        const bookSelected = bookshelf.find(
          (bookItem) => bookItem.id === book.id
        );

        if (bookSelected) {
          bookSelected.title = updatedTitle;
          bookSelected.author = updatedAuthor;
          bookSelected.year = updatedYear;

          document.dispatchEvent(render);
          document.dispatchEvent(save_to_local);
        }
      });
    });

    const buttonDelete = document.createElement("button");
    buttonDelete.innerText = "Delete";
    buttonDelete.setAttribute("data-testid", "bookItemDeleteButton");
    buttonDelete.addEventListener("click", (e) => {
      e.preventDefault();
      deleteBook(id);
    });

    const containerAction = document.createElement("div");
    containerAction.append(buttonStatus, buttonEdit, buttonDelete);

    const cardBook = document.createElement("div");
    cardBook.classList.add("card-item");
    cardBook.setAttribute("data-bookId", id);
    cardBook.setAttribute("data-testid", "bookItem");
    cardBook.setAttribute("id", `bookItem-${id}`);

    cardBook.append(deTitle, containerInfo, containerAction);
    return cardBook;
  }

  function getBook() {
    const id = generateIdBook();
    const title = document.getElementById("bookFormTitle").value;
    const author = document.getElementById("bookFormAuthor").value;
    const year = document.getElementById("bookFormYear").value;
    const isComplete = document.getElementById("bookFormIsComplete").checked;

    return {
      id,
      title,
      author,
      year: Number(year),
      isComplete,
    };
  }

  const thisIsFormSearch = document.getElementById("searchBook");
  thisIsFormSearch.addEventListener("submit", (e) => {
    e.preventDefault();
    const searchText = document.getElementById("searchBookTitle").value;
    const hasil = bookshelf.filter(function (book) {
      return book.title.toLowerCase().includes(searchText.toLowerCase());
    });

    containerBookIncomplete.innerText = "";
    containerBookComplete.innerText = "";

    hasil.forEach((book) => {
      const bookElement = renderBook(book);
      if (book.isComplete) {
        containerBookComplete.append(bookElement);
      } else {
        containerBookIncomplete.append(bookElement);
      }
    });
  });

  document.dispatchEvent(render);
});
