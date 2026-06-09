# Restaurant Catalog — Progressive Web App

A Progressive Web App (PWA) for browsing, viewing, and saving favorite restaurants, built with vanilla JavaScript and Webpack.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
git clone https://github.com/your-username/restaurant-catalog-pwa.git
cd restaurant-catalog-pwa
npm install
```

### Running the App

**Development mode:**

```bash
npm start
```

Open your browser and go to **http://localhost:8080**

**Production build:**

```bash
npm run build
```

---

## Submission Criteria

### 1. Home Page (Restaurant List)

- Displays a list of restaurants fetched from the API
- Each restaurant card shows the name, city, rating, and thumbnail image
- Clicking a restaurant card navigates to the detail page
- Responsive layout across all screen sizes (mobile, tablet, desktop)

### 2. Restaurant Detail Page

- Displays complete restaurant information:
  - Name, address, city, and rating
  - Description
  - Categories
  - Menu (foods & drinks)
  - Customer reviews
- Accessible via URL with restaurant ID (e.g. `/detail/rqdv5juczeskfw1e867`)

### 3. Favorite Restaurant Page

- Displays a list of restaurants saved as favorites
- Users can add or remove a restaurant from favorites on the detail page
- Favorites are stored using **IndexedDB** so data persists after page reload
- Shows an empty state message when no favorites have been saved

### 4. Native Capability (PWA)

- **Service Worker** — App works offline and caches static assets
- **Web App Manifest** — App can be installed to the home screen (Add to Home Screen)
- **Responsive Design** — Optimized for all screen sizes
- **App Shell** — Fast initial load with shell architecture

### 5. Code Quality

- Uses **Webpack** as module bundler with separate dev/prod config
- Follows **ES6+** JavaScript standards (modules, async/await, arrow functions)
- **ESLint** configured for consistent code style
- Clean folder structure with separation of concerns
- Accessible HTML with proper semantic elements and ARIA attributes

---

## Tech Stack

- **Language**: Vanilla JavaScript (ES6+)
- **Module Bundler**: Webpack 5
- **Storage**: IndexedDB (via idb library)
- **API**: Dicoding Restaurant API
- **PWA**: Service Worker + Web App Manifest
- **Styling**: CSS3

---

## 📦 Scripts

| Script  | Command         | Description                  |
| ------- | --------------- | ---------------------------- |
| `start` | `npm start`     | Start the development server |
| `build` | `npm run build` | Build for production         |
| `lint`  | `npm run lint`  | Run ESLint code check        |

---

## 🌐 API Reference

Base URL: `https://restaurant-api.dicoding.dev`

| Method | Endpoint                     | Description                |
| ------ | ---------------------------- | -------------------------- |
| GET    | `/list`                      | Retrieve all restaurants   |
| GET    | `/detail/{id}`               | Retrieve restaurant detail |
| GET    | `/images/medium/{pictureId}` | Get restaurant image       |

---

## 📱 PWA Features

| Feature             | Description                                                   |
| ------------------- | ------------------------------------------------------------- |
| **Offline Support** | App remains accessible without internet connection            |
| **Installable**     | Can be installed on mobile and desktop devices                |
| **Cache Strategy**  | Static assets and API responses are cached via Service Worker |
| **Responsive**      | Works on all screen sizes                                     |

---

## 👤 Author

**Andini Aisyah H.**
