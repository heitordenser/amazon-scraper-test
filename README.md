# Amazon Product Scraper Test Project

Simple full‑stack application that scrapes the first page of Amazon search results for a given keyword.

## 🛠 Tech Stack
- **Backend**: Bun + Express + Axios + JSDOM
- **Frontend**: Vite + Vanilla JS + HTML/CSS

## 🚀 Getting Started

### Prerequisites
1. [Bun](https://bun.sh) installed globally.
2. Node.js (>=18) and npm (for the frontend).

### Backend
```bash
cd backend
bun install
bun run index.ts    # starts on http://localhost:3000
```

### Frontend
```bash
cd ../frontend
npm install
npm run dev         # opens on http://localhost:5173
```

## Usage
1. Start **backend**; then **frontend**.
2. Type a keyword (e.g., `laptop`) and click **Search**.
3. The first‑page product listings are displayed (title, rating, reviews, image).

## 📄 License
MIT