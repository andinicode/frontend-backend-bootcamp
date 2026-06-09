# Restaurant Catalog — PWA + Optimized

A Progressive Web App (PWA) for browsing, viewing, and saving favorite restaurants — optimized with image compression, bundle optimization, integration testing, and end-to-end testing.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
git clone https://github.com/your-username/restaurant-catalog-pwa-optimized.git
cd restaurant-catalog-pwa-optimized
npm install
```

---

## Running the App

### 1. Install dependencies

```bash
npm install
```

### 2. Build the project

```bash
npm run build
```

### 3. Serve the production build

```bash
npm run serve
```

Open your browser and go to **http://localhost:8080**

### 4. Run Integration Tests

```bash
npm run test
```

### 5. Run End-to-End Tests

```bash
npm run e2e
```

---

## Submission Criteria

### 1. Home Page (Restaurant List)

- Displays a list of restaurants fetched from the API
- Each restaurant card shows the name, city, rating, and thumbnail image
- Clicking a restaurant card navigates to the detail page
- Responsive layout across all screen sizes (mobile, tablet, desktop)

### 2. Restaurant Detail Page

- Displays complete restaurant information including name, address, city, rating, description, categories, menu, and customer reviews
- Accessible via URL with restaurant ID (e.g. `/detail/rqdv5juczeskfw1e867`)

### 3. Favorite Restaurant Page

- Displays a list of restaurants saved as favorites
- Users can add or remove a restaurant from favorites on the detail page
- Favorites are stored using IndexedDB so data persists after page reload
- Shows an empty state message when no favorites have been saved

### 4. Native Capability (PWA)

- Service Worker — App works offline and caches static assets
- Web App Manifest — App can be installed to the home screen
- Responsive Design — Optimized for all screen sizes
- App Shell — Fast initial load with shell architecture

### 5. Code Quality

- Uses Webpack as module bundler with separate dev/prod config
- Follows ES6+ JavaScript standards (modules, async/await, arrow functions)
- Clean folder structure with separation of concerns
- Accessible HTML with proper semantic elements and ARIA attributes

### 6. Integration Test

- Unit and integration tests written using Jest
- Tests cover core features: restaurant list, detail, and favorites
- Run with `npm run test`

### 7. End to End Test

- E2E tests written using Playwright or Codecept.js
- Covers user flows: browsing restaurants, viewing detail, adding and removing favorites
- Run with `npm run e2e`

### 8. Image Optimization

- Restaurant images are compressed and served in WebP format
- Images use `srcset` and `sizes` for responsive loading
- Lazy loading applied to all images using `loading="lazy"`

### 9. Bundle Optimization

- Code splitting — JavaScript is split into smaller chunks
- Tree shaking — Unused code is removed from the final bundle
- Minification — HTML, CSS, and JS are minified in production build

---

## Scripts

| Script  | Command         | Description                |
| ------- | --------------- | -------------------------- |
| install | `npm install`   | Install all dependencies   |
| build   | `npm run build` | Build for production       |
| serve   | `npm run serve` | Serve the production build |
| test    | `npm run test`  | Run integration tests      |
| e2e     | `npm run e2e`   | Run end-to-end tests       |

---

## API Reference

Base URL: `https://restaurant-api.dicoding.dev`

| Method | Endpoint                     | Description                |
| ------ | ---------------------------- | -------------------------- |
| GET    | `/list`                      | Retrieve all restaurants   |
| GET    | `/detail/{id}`               | Retrieve restaurant detail |
| GET    | `/images/medium/{pictureId}` | Get restaurant image       |

---

## Tech Stack

- Language: Vanilla JavaScript (ES6+)
- Module Bundler: Webpack 5
- Storage: IndexedDB (via idb library)
- API: Dicoding Restaurant API
- PWA: Service Worker + Web App Manifest
- Testing: Jest (Integration) + Playwright/Codecept.js (E2E)
- Styling: CSS3

---

## Author

Andini Aisyah H.
