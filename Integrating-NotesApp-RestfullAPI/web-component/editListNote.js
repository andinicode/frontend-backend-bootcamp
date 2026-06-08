class EditListNote extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
          <style>
            .edit-list-note {
              text-align: right;
              font-family: "Bodoni Moda SC", serif;
              font-weight: 500;
              font-size: 30px;
              color: white ;
            
            }
          </style>
          <div class="edit-list-note">
            <h2>* List Notes</h2>
            <hr />
          </div>
        `;
  }

  connectedCallback() {
    const noteContainer = this.shadowRoot.querySelector(".note-container");

    if (noteContainer) {
      noteContainer.textContent = "Daftar Catatan";
    }
  }
}

customElements.define("edit-list-note", EditListNote);
