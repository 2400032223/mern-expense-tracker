Smart Expense & Budget Tracker (MERN Stack)

A full-stack personal finance and expense tracking web application built with MongoDB, Express.js, React.js, and Node.js, developed using the CodeZero (Code0) AI IDE extension in VS Code.

Problem Statement

Tracking daily expenses and income manually makes it difficult to monitor net balance, identify spending patterns by category, or maintain accurate transaction records. This application solves that by providing a fast, responsive dashboard to record, edit, filter, and analyze personal financial transactions in real time.

Features & Functionality

• Real-Time Financial Summary: Dynamically calculates and displays Total Balance, Total Income, and Total Expenses in INR (₹).
• Full CRUD Transaction Management: Create, read, update, and delete income and expense entries with title, amount, category, optional date, and notes.
• Smart Category Input & Filtering: Supports both quick preset category suggestions (Food, Salary, Utilities, Transport, Entertainment, Shopping, Other) via <datalist> and custom categories, paired with live category filtering.
• Client & Server Validation: Enforces required fields, positive numeric amounts (> 0), valid income/expense types, and clean HTTP 400/404/500 JSON error handling.

Technologies Used

• Frontend: React.js (Vite), Axios, Custom Responsive CSS
• Backend: Node.js, Express.js, CORS, Dotenv
• Database: MongoDB, Mongoose ODM
• AI Development Tool: CodeZero (frigga.code0) VS Code Extension with GitHub Copilot CLI

Application Architecture

Show Code
Download diagram SVG

Setup & Installation Instructions


Prerequisites

• Node.js (v20+ or v22+)
• MongoDB (Local MongoDB Server running on 127.0.0.1:27017 or a MongoDB Atlas URI)

1. Clone the Repository

bash
git clone https://github.com/2400032223/mern-expense-tracker.git
cd mern-expense-tracker
Use code with caution.

2. Configure & Install Backend

bash
cd server
npm install
Use code with caution.
Create a .env file inside server/ with:
env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
Use code with caution.

3. Install Frontend

bash
cd ../client
npm install
Use code with caution.

Instructions to Run the Application

1. Start the Backend Server (from server/):bash
node index.js
Use code with caution.
The API server starts on http://localhost:5000.
2. Start the React Frontend (in a new terminal, from client/):bash
npm run dev
Use code with caution.
Open http://localhost:5173 in your browser.

Screenshots


Known Limitations

• Single-User Local Session: User authentication (JWT/login) is not implemented in this version; all transactions share a single database workspace.
• No Date-Range or CSV Export: Transactions can be filtered by category, but monthly date-range filtering and CSV export are not yet supported.
• Static Local API URL: The frontend currently points to http://localhost:5000/api/transactions rather than a Vite environment variable.

AI Development Experience with CodeZero (frigga.code0)

I used the CodeZero AI IDE extension in VS Code (paired with GitHub Copilot CLI) in structured plan-and-review mode (asks first) across the development lifecycle. CodeZero's repository-aware planning allowed me to inspect implementation plans before file modifications, automatically execute build/lint checks, and maintain cross-folder context between server/ and client/.

Specific Tasks Completed Using CodeZero

1. Backend Architecture & CRUD API Scaffolding
	• How CodeZero helped: Planned and generated server/models/Transaction.js, server/routes/transactions.js, and server/index.js with Mongoose schema rules and REST endpoints (GET, POST, PUT, DELETE).
	• What I independently verified: Verified syntax checks, started the Express server locally, tested POST and GET endpoints via PowerShell (Invoke-RestMethod), and inspected the persisted documents in MongoDB Compass.
	• Outcome: A working, modular Express + MongoDB backend running on port 5000.
2. Backend Input Validation & Error-Handling Audit
	• How CodeZero helped: Audited server/routes/transactions.js and server/index.js to verify edge cases around malformed MongoDB ObjectIds, missing required fields, and zero/negative amounts.
	• What I independently verified: Traced the validateId middleware and global error handler in index.js to confirm invalid requests return structured JSON 400/404 responses without crashing the Node process.
	• Outcome: Confirmed resilient API validation and clean HTTP status codes across all routes.
3. Context-Aware React Frontend & Dashboard Generation
	• How CodeZero helped: Inspected the backend schema and routes directly to generate App.jsx, SummaryCards.jsx, TransactionForm.jsx, and TransactionList.jsx using Axios, and automatically caught and fixed React hook lint warnings during verification.
	• What I independently verified: Ran npm run build and npm run lint, then manually tested creating, editing, deleting, filtering, and refreshing data in the browser.
	• Outcome: A responsive, zero-warning React dashboard synced with the Express API.
4. UX Enhancement: Preset Category Suggestions (<datalist>)
	• How CodeZero helped: Updated TransactionForm.jsx to attach an HTML <datalist> with common expense/income categories while preserving custom category input.
	• What I independently verified: Tested both selecting preset categories from the dropdown and entering custom categories in the browser, confirming npm run lint and npm run build passed.
	• Outcome: Faster transaction entry without restricting flexible user-defined categories.