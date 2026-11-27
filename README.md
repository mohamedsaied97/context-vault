# ContextVault

A full-stack sentence-mining and quote-tracking web application built to help learners save sentences in context, organize them by source and tags, and track their mastery progress.

## Tech Stack
- **Frontend:** React (Vite), Custom CSS
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Authentication:** JWT & bcryptjs

## Features
- Secure user registration and login with password hashing and JWT authentication.
- Create, read, update (toggle mastered status), and delete saved sentences.
- Real-time search by sentence, source, or tag.
- Filter entries by learning status (All, Learning, Mastered) with a live mastery progress bar.

## How to Run Locally
1. Create a PostgreSQL database named `contextvault` and create the `users` and `entries` tables.
2. In `/server`, create a `.env` file with `PORT`, `DATABASE_URL`, and `JWT_SECRET`, then run:
   `npm install && node index.js`
3. In `/client`, run:
   `npm install && npm run dev`