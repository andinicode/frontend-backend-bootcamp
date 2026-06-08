class AppBar extends HTMLElement {
  constructor() {
    super();
    this.innerHTML = `
              <style>
                header {
                  background-color: #efeee7;
                  color: rgb(81, 78, 78);
                  padding: 20px;
                  text-align: center;
                  position: sticky;
                }
                h1 {
                  font-family: "Arapey", serif;
                  font-size: 5rem;
                  font-weight: 500;
                  font-style: italic;
                  position: relative;
                  display: inline-block;
                  padding-bottom: 20x;
                  padding-top: 30px;
                }
              </style>
              <header>
                <h1>${this.getAttribute("~ Note App") || "~ Note App"}</h1>
              </header>
            `;
  }
}

customElements.define("app-bar", AppBar);
