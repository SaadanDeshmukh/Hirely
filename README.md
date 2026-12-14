# Hirely – Job Portal

A MERN Stack Job Portal project built to help job seekers discover opportunities and recruiters manage job applications.

## Project Overview

Hirely is a full-stack web development project designed to provide a platform for candidates and recruiters.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB (planned integration)

## Current Features

- Job listing interface
- Job cards
- Search jobs by title, company, and location
- Filter jobs by category
- Basic frontend and backend setup

*Note: Job listings currently use sample data. Database integration and authentication are still pending.*

## Project Structure

```text
Hirely/
├── backend/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/SaadanDeshmukh/Hirely.git
cd Hirely
```

### 2. Start the backend

```bash
cd backend
npm install
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Development Progress

### 13 December 2026

- Set up the development environment.
- Installed and configured Node.js and npm.
- Set up the React frontend using Vite.
- Created the Express backend.
- Started the backend server on port 5000.
- Built the initial job listing interface.
- Implemented frontend job search and category filtering using sample data.
- Configured Git and GitHub.
- Created the GitHub repository and pushed the initial project.

## Upcoming Tasks

- [ ] Connect MongoDB Atlas.
- [ ] Create User and Job models.
- [ ] Implement user registration and login.
- [ ] Add JWT authentication.
- [ ] Connect frontend with backend APIs.
- [ ] Implement job application functionality.
- [ ] Build recruiter dashboard.
- [ ] Deploy the application.

## Repository

GitHub: https://github.com/SaadanDeshmukh/Hirely

---

**Project:** Hirely  
**Type:** Full-Stack Job Portal  
**Status:** In Development
