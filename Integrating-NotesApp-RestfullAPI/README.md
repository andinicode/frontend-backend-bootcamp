# Integrating Notes App — RESTful API

A frontend Notes App that integrates with a RESTful API, built with vanilla JavaScript and Webpack.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
git clone https://github.com/your-username/Integrating-NotesApp-RestfullAPI.git
cd Integrating-NotesApp-RestfullAPI
npm install
```

### Running the App

```bash
npm start
```

Open your browser and go to **http://localhost:8080**

---

## Submission Criteria

### 1. Maintaining Previous Mandatory Submission Criteria

- A form is available to add new notes
- Input validation requires a minimum of 5 characters for the note title
- Notes are displayed in a list
- Archive and delete features are available
- Responsive layout across various screen sizes

### 2. Utilizing RESTful API as a Data Source

- Note data is fetched from the **Dicoding Notes API** (`https://notes-api.dicoding.dev/v2`)
- Supported operations:
  - `GET /notes` — Retrieve all active notes
  - `GET /notes/archived` — Retrieve all archived notes
  - `POST /notes` — Add a new note
  - `POST /notes/{id}/archive` — Archive a note
  - `POST /notes/{id}/unarchive` — Restore a note from archive
  - `DELETE /notes/{id}` — Delete a note

### 3. Using Webpack as a Module Bundler

- Entry point: `main.js`
- Output: `dist/bundle.js`
- Supports CSS loader, file loader, and asset/resource for images
- Separate configuration for development (`webpack.dev.js`) and production (`webpack.prod.js`)

### 4. Using Fetch API

- All requests to the RESTful API use the native `fetch()`
- Supports GET, POST, and DELETE methods
- Error handling using `try/catch`

### 5. Loading Indicator

- A loading indicator appears on every API request (fetch, add, archive, delete, restore)
- The loading indicator disappears automatically once the request is complete

---

## Tech Stack

- **Language**: Vanilla JavaScript (ES6+)
- **Module Bundler**: Webpack 5
- **API**: Dicoding Notes API v2
- **Styling**: CSS3 + Google Fonts
- **Web Components**: Custom Elements API

---

## Scripts

| Script  | Command         | Description                  |
| ------- | --------------- | ---------------------------- |
| `start` | `npm start`     | Start the development server |
| `build` | `npm run build` | Build for production         |

---

## API Reference

Base URL: `https://notes-api.dicoding.dev/v2`

| Method | Endpoint                | Description                 |
| ------ | ----------------------- | --------------------------- |
| GET    | `/notes`                | Retrieve all active notes   |
| GET    | `/notes/archived`       | Retrieve all archived notes |
| POST   | `/notes`                | Add a new note              |
| POST   | `/notes/{id}/archive`   | Archive a note              |
| POST   | `/notes/{id}/unarchive` | Restore a note              |
| DELETE | `/notes/{id}`           | Delete a note               |

---

## Author

**Andini Aisyah H.**
