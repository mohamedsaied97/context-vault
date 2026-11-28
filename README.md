# ContextVault

A full-stack web application designed for language learners to save, organize, and master vocabulary through full contextual sentences rather than isolated word lists.

🔗 **Live Demo:** https://context-vault-xnx2.vercel.app

## Features

- **User Authentication:** Secure sign-up and login powered by JWT (Bearer Token) authentication.
- **Contextual Entries:** Save sentences along with their source (Book, Podcast, YouTube, etc.), custom tags, and personal notes.
- **Mastery Tracking:** Toggle sentences between *Learning* and *Mastered* with a live Mastery Progress bar.
- **Smart Duplicate Prevention:** Case-insensitive and whitespace-trimmed validation on both frontend and backend to prevent saving duplicate sentences.
- **Filter & Search:** Filter entries by status (*All*, *Learning*, *Mastered*) and search in real time across sentences, sources, and tags.
- **Full CRUD Operations:** Create, read, update mastery status, and delete entries seamlessly.

## Tech Stack

- **Frontend:** React (Vite), CSS
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL (hosted on Neon)
- **Authentication:** JSON Web Tokens (JWT)
- **Deployment:** Vercel (Frontend & Serverless Backend)

## Getting Started (Local Setup)

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/mohamedsaied97/context-vault.git](https://github.com/mohamedsaied97/context-vault.git)
   cd context-vault
   ```

2. **Setup the Backend (`server`):**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory with your `DATABASE_URL` and `JWT_SECRET`, then run:
   ```bash
   npm start
   ```

3. **Setup the Frontend (`client`):**
   ```bash
   cd client
   npm install
   ```
   Create a `.env` file in the `client` directory with `VITE_API_URL=http://localhost:5000`, then run:
   ```bash
   npm run dev
   ```