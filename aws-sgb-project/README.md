# AWS SBG REC — Full Project

## How to run

### Step 1 — Install Node.js (if not already)
Download from: https://nodejs.org  (choose LTS version)

### Step 2 — Open this folder in VS Code
File → Open Folder → select the "aws-sgb-project" folder

### Step 3 — Open the terminal in VS Code
Press: Ctrl + `  (backtick key)

### Step 4 — Install dependencies
npm install

### Step 5 — Start the app
npm run dev

### Step 6 — Open in browser
Go to: http://localhost:5173

---

## What's inside

- Landing Page  → the homepage (aws-sgb-rec.jsx renamed to LandingPage.jsx)
- Dashboard     → the post-login page (aws-sgb-dashboard.jsx renamed to Dashboard.jsx)
- App.jsx       → connects both pages (clicking Log In / Join navigates to Dashboard)

## Folder structure

src/
  App.jsx          ← main router
  LandingPage.jsx  ← homepage
  Dashboard.jsx    ← dashboard after login
  main.jsx         ← entry point
  index.css        ← empty (styles are inside each component)
