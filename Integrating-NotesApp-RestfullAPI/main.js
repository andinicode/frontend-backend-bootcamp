const BASE_URL = "https://notes-api.dicoding.dev/v2/notes"; // Update BASE_URL to include the endpoint
import { deleteNote, archiveNote } from "./button.js";
import "./style.css";
import Appbar from "./web-component/appBar.js";
import ArchivedNotes from "./web-component/archive-note.js";
import EditListNote from "./web-component/editListNote.js";
import Footer from "./web-component/footer.js";

import image1 from "./image/image1.png";
import image2 from "./image/image2.png";
import image3 from "./image/image3.png";
import image4 from "./image/image4.png";
console.log(image1);

const namaContainer = document.querySelector(".image-grid");

const container = document.createElement("div");
container.classList.add("image-grid");
const containerImg1 = document.createElement("div");
containerImg1.classList.add("image-box");

const img1 = document.createElement("img");
img1.src = image1;

containerImg1.appendChild(img1);

namaContainer.append(containerImg1);
const containerImg2 = document.createElement("div");
const img2 = document.createElement("img");
img2.src = image2;

containerImg2.classList.add("image-box");
containerImg2.appendChild(img2);
namaContainer.append(containerImg2);

const containerImg3 = document.createElement("div");
const img3 = document.createElement("img");
img3.src = image3;

containerImg3.classList.add("image-box");
containerImg3.appendChild(img3);
namaContainer.append(containerImg3);

const containerImg4 = document.createElement("div");
const img4 = document.createElement("img");
img4.src = image4;

containerImg4.classList.add("image-box");
containerImg4.appendChild(img4);
namaContainer.append(containerImg4);

document.addEventListener("DOMContentLoaded", () => {
  let notesData = [];
  const noteListEl = document.querySelector("#notesList");
  const archiveListEl = document.querySelector("#archiveList");
  const noteForm = document.querySelector("#title-note");
  const noteTitleInput = document.querySelector("#add-title-note");
  const noteBodyInput = document.querySelector("textarea[name='notes']");
  const validationMessage = document.createElement("div");
  const loadingIndicator = document.createElement("div");

  loadingIndicator.textContent = "Loading...";
  loadingIndicator.style.color = "white";
  loadingIndicator.style.display = "none";
  loadingIndicator.style.position = "fixed";
  loadingIndicator.style.top = "50%";
  loadingIndicator.style.left = "50%";
  loadingIndicator.style.transform = "translate(-50%, -50%)";
  // loadingIndicator.style.backgroundColor = "#ffffff";
  // loadingIndicator.style.borderRadius = "16px";
  loadingIndicator.style.padding = "2px";
  document.body.appendChild(loadingIndicator);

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

  const fetchNotes = async () => {
    try {
      loadingIndicator.style.display = "block";
      const response = await fetch(BASE_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await response.json();
      notesData = result.data;
      renderNotes();
    } catch (error) {
      console.error("Failed to fetch notes:", error);
    } finally {
      setTimeout(() => {
        loadingIndicator.style.display = "none";
      }, 1000);
    }
  };

  const addNote = async (note) => {
    try {
      console.log("Showing loading indicator");
      loadingIndicator.style.display = "block";
      const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      });
      const result = await response.json();

      if (result.status === "success") {
        console.log("Note created:", result.data);
        notesData.unshift(result.data); // Add the new note to the top of the list
        renderNotes();
      } else {
        console.error("Failed to add note:", result.message);
      }
    } catch (error) {
      alert("Failed to add note:", error.message);
    } finally {
      loadingIndicator.style.display = "none";
    }
  };

  const renderNotes = () => {
    noteListEl.innerHTML = "";
    archiveListEl.innerHTML = "";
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
            <button class="archive-btn" data-noteid="${
              note.id
            }">Archive This</button>
            <button class="delete-btn" data-noteid="${note.id}">Delete</button>
          </div>
        </article>
      `;

      if (!note.archived) {
        const noteItem = templateNoteItem(note);
        noteListEl.innerHTML += noteItem;
        const noteBox = noteListEl.lastElementChild.querySelector(".note-box");
        maxHeight = Math.max(maxHeight, noteBox.offsetHeight);
      } else {
        const archivedItem = `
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
              <button class="restore-btn" data-noteid="${
                note.id
              }">Restore</button>
              <button class="delete-btn" data-noteid="${
                note.id
              }">Delete</button>
            </div>
          </article>
        `;
        archiveListEl.innerHTML += archivedItem;
      }
    });

    const noteBoxes = noteListEl.querySelectorAll(".note-box");
    noteBoxes.forEach((box) => {
      box.style.height = `${maxHeight}px`;
    });

    addButtonListeners();
  };

  const addButtonListeners = () => {
    const archiveButtons = document.querySelectorAll(".archive-btn");
    archiveButtons.forEach((button) => {
      button.addEventListener("click", async () => {
        const noteId = button.getAttribute("data-noteid");
        await archiveNoteFunc(noteId);
      });
    });

    const deleteButtons = document.querySelectorAll(".delete-btn");
    deleteButtons.forEach((button) => {
      button.addEventListener("click", async () => {
        const noteId = button.getAttribute("data-noteid");
        await deleteNoteFunc(noteId);
      });
    });

    const restoreButtons = document.querySelectorAll(".restore-btn");
    restoreButtons.forEach((button) => {
      button.addEventListener("click", async () => {
        const noteId = button.getAttribute("data-noteid");
        await restoreNoteFunc(noteId);
      });
    });
  };

  noteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = noteTitleInput.value;
    const body = noteBodyInput.value;

    if (title.length < 5) {
      validationMessage.textContent = "Input at least 5 characters";
      validationMessage.style.display = "block";
      return;
    }

    const newNote = {
      title: title,
      body: body,
    };

    addNote(newNote);
    noteForm.reset();
    validationMessage.style.display = "none";
  });

  const archiveNoteFunc = async (noteId) => {
    try {
      loadingIndicator.style.display = "block";
      const response = await fetch(`${BASE_URL}/${noteId}/archive`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Failed to archive note:", errorData);
        throw new Error("Error archiving note: " + errorData.message);
      }

      const updatedNote = await response.json();
      notesData = notesData.map((note) =>
        note.id === noteId ? { ...note, archived: true } : note
      );
      renderNotes();
    } catch (error) {
      alert("Failed to archive note:", error.message);
    } finally {
      loadingIndicator.style.display = "none";
    }
  };

  const deleteNoteFunc = async (noteId) => {
    try {
      loadingIndicator.style.display = "block";
      const response = await fetch(`${BASE_URL}/${noteId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const result = await response.json();
        console.log(result.message);
        notesData = notesData.filter((note) => note.id !== noteId);
        renderNotes();
      } else {
        const errorData = await response.json();
        console.error("Failed to delete note:", errorData);
      }
    } catch (error) {
      alert("Failed to delete note:", error.message);
    } finally {
      loadingIndicator.style.display = "none";
    }
  };

  const restoreNoteFunc = async (noteId) => {
    try {
      loadingIndicator.style.display = "block";
      const response = await fetch(`${BASE_URL}/${noteId}/unarchive`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Failed to restore note:", errorData);
        throw new Error("Error restoring note: " + errorData.message);
      }

      const updatedNote = await response.json();
      notesData = notesData.map((note) =>
        note.id === noteId ? { ...note, archived: false } : note
      );
      renderNotes();
    } catch (error) {
      alert("Failed to restore note:", error.message);
    } finally {
      loadingIndicator.style.display = "none";
    }
  };

  fetchNotes();
});
