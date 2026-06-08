class ArchivedNotes extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
            <style>
              .archive-note {
                text-align: right;
                font-family: "Bodoni Moda SC", serif;
                font-weight: 500;
                font-size: 30px;
                color: white ;
              
              }
            </style>
            <div class="archive-note">
              <h2>* Archived Notes</h2>
              <hr />
            </div>
          `;
  }

  connectedCallback() {
    const noteContainer = this.shadowRoot.querySelector(".note-container");

    if (noteContainer) {
      noteContainer.textContent = "Arsip Catatan";
    }
  }
}

customElements.define("archive-note", ArchivedNotes);
