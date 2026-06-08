// buttons.js

// Menghapus catatan dari daftar
export function deleteNote(noteId) {
  const noteItem = document.querySelector(`[data-noteid="${noteId}"]`);
  if (noteItem) {
    noteItem.remove(); // Hapus elemen catatan dari DOM
    // Hapus dari API jika diperlukan
    deleteNoteFromAPI(noteId);
  }
}

// Mengarsipkan catatan
export function archiveNote(note) {
  deleteNote(note.id); // Hapus dari daftar catatan
  renderArchivedNoteItem(note); // Render catatan di daftar arsip
}

// Fungsi untuk merender catatan yang diarsipkan
function renderArchivedNoteItem(note) {
  const archiveList = document.getElementById("archiveList");

  const archivedItem = document.createElement("article");
  archivedItem.classList.add("archive-item");
  archivedItem.setAttribute("data-noteid", note.id);
  archivedItem.innerHTML = `
      <div class="note-box">
        <h3 class="note-title">${note.title}</h3>
        <hr />
        <div class="note-description">
          <p class="note-content">${note.content}</p>
        </div>
        <button class="delete-archive-button" data-testid="DeleteArchiveButton">Delete</button>
      </div>
    `;

  // Tambahkan event listener untuk tombol delete di arsip
  archivedItem
    .querySelector(".delete-archive-button")
    .addEventListener("click", () => {
      deleteArchivedNote(note.id); // Hapus catatan dari arsip
    });

  archiveList.appendChild(archivedItem);
}

// Menghapus catatan dari arsip
function deleteArchivedNote(noteId) {
  const archivedItem = document.querySelector(`[data-noteid="${noteId}"]`);
  if (archivedItem) {
    archivedItem.remove(); // Hapus elemen catatan dari arsip
    // Jika ingin menambahkan kembali ke daftar catatan, panggil renderNoteItem
    const noteToRestore = {
      id: noteId,
      title: archivedItem.querySelector(".note-title").textContent,
      content: archivedItem.querySelector(".note-content").textContent,
    };
    renderNoteItem(noteToRestore); // Render kembali ke daftar catatan
  }
}
