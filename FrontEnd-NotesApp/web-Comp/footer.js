class Footer extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
          <style>
            .footer-notes {
              text-align: center;
              font-family: "Mrs Saint Delafield", cursive;
              font-weight: 400;
              font-size: 32px;
              color: white;
            }
          </style>
          <footer>
             <h2 class="footer-notes">
                    ${
                      this.getAttribute("data-note-footer") ||
                      "by Andini Aisyah H."
                    }
                </h2>
          </footer>
        `;
    console.log(
      "Footer initialized with attribute:",
      this.getAttribute("data-note-footer")
    );
  }
}

customElements.define("custom-footer", Footer);
