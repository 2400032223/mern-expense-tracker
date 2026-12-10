# Expense & Budget Tracker

A full-stack personal finance web application built with MongoDB, Express, React, and Node.js using the CodeZero VS Code extension.

## Overview
This application helps individuals log daily income and spending, check live balances, and filter transactions by category.

## Core Capabilities
- **Balance Overview:** Displays net balance, total income, and total expenses in real time.
- **Transaction CRUD:** Add, view, update, and remove financial entries with title, amount, category, date, and optional notes.
- **Category Suggestions & Filtering:** Offers preset category autocomplete options alongside custom entries and instant category filtering.
- **Validation & Error Responses:** Checks required inputs and positive amounts on both frontend and backend with clear JSON error messages.

## Tech Stack
- **Frontend:** React, Vite, Axios, CSS
- **Backend:** Node.js, Express, Dotenv, CORS
- **Database:** MongoDB, Mongoose
- **AI Assistant:** CodeZero (`frigga.code0`) with GitHub Copilot CLI

## Folder Structure
```text
mern-expense-tracker/
├── client/          # React frontend
├── server/          # Express API and Mongoose models
├── docs/            # Application screenshots
└── .gitignore
```

## Local Setup

### 1. Clone and Install Backend
```bash
git clone https://github.com
cd mern-expense-tracker/server
npm install
```
Create `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
```

### 2. Install Frontend
```bash
cd ../client
npm install
```

## Running the App
1. Start the API server inside `server/`:
   ```bash
   node index.js
   ```
2. Start the frontend inside `client/`:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Screenshot
![App Dashboard](docs/dashboard.png)

## Known Limitations
- Multi-user authentication is not included; all entries share one database collection.
- Date-range filtering and CSV export are not yet supported.
- The backend API URL is hardcoded for local development rather than configured via Vite environment variables.

## CodeZero AI Workflow
I used CodeZero in plan-and-review mode throughout development:
1. **API & Schema Generation:** Planned and created the Mongoose schema and Express CRUD routes, which I verified via PowerShell API requests and MongoDB Compass.
2. **Error Handling Audit:** Reviewed ObjectId validation and negative-amount rejection middleware, confirming clean `400` and `404` JSON responses.
3. **Frontend Component Build:** Generated the modular React dashboard components from the backend contract and verified zero lint or build warnings.
4. **Category Autocomplete Upgrade:** Added preset category suggestions to the transaction form and verified custom input compatibility in the browser.
