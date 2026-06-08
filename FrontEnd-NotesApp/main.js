import notesData from "./sample-data.js";

document.addEventListener("DOMContentLoaded", () => {
  const noteListEl = document.querySelector("#notesList");
  const noteForm = document.querySelector("#title-note");
  const noteTitleInput = document.querySelector("#add-title-note");
  const noteBodyInput = document.querySelector("textarea[name='notes']");
  const validationMessage = document.createElement("div");

  validationMessage.style.color = "white";
  validationMessage.style.fontSize = "0.9em";
  validationMessage.style.marginTop = "5px";
  validationMessage.style.display = "none";
  validationMessage.textContent = "Input at least 5 characters";

  noteTitleInput.insertAdjacentElement("afterend", validationMessage);

  noteTitleInput.addEventListener("input", () => {
    if (noteTitleInput.value.length < 5) {
      validationMessage.style.display = "block";
    } else {
      validationMessage.style.display = "none";
    }
  });

  const loadFromLocalStorage = () => {
    const notesDataFromStorage = localStorage.getItem("notesData");
    return notesDataFromStorage ? JSON.parse(notesDataFromStorage) : [];
  };

  const saveToLocalStorage = () => {
    localStorage.setItem("notesData", JSON.stringify(notesData));
  };

  const renderNotes = () => {
    noteListEl.innerHTML = "";
    let maxHeight = 0;

    notesData.forEach((note) => {
      const templateNoteItem = (note) => `
          <article tabindex="0" class="note-item" data-noteid="${note.id}">
            <div class="note-box">
              <h3 class="note-title">${note.title}</h3>
              <hr />
              <div class="note-description">
                <p class="note-content">${note.body}</p>
                <small class="note-date">Created on: ${new Date(
                  note.createdAt
                ).toLocaleDateString()}</small>
              </div>
            </div>
          </article>
        `;

      if (!note.archived) {
        const noteItem = templateNoteItem(note);
        noteListEl.innerHTML += noteItem;

        const noteBox = noteListEl.lastElementChild.querySelector(".note-box");
        maxHeight = Math.max(maxHeight, noteBox.offsetHeight);
      }
    });

    const noteBoxes = noteListEl.querySelectorAll(".note-box");
    noteBoxes.forEach((box) => {
      box.style.height = `${maxHeight}px`;
    });
  };

  noteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = noteTitleInput.value;
    const body = noteBodyInput.value;

    if (title.length < 5) {
      validationMessage.textContent = "Input at least 5 characters";
      validationMessage.style.display = "block";
      return; // Stop submit jika input tidak valid
    }

    const newNote = {
      id: Date.now(),
      title: title,
      body: body,
      createdAt: new Date(),
      archived: false,
    };

    notesData.unshift(newNote);
    saveToLocalStorage();
    noteForm.reset();
    validationMessage.style.display = "none";
    renderNotes();
  });

  notesData.push(...loadFromLocalStorage());
  renderNotes();
});
