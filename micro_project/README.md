# Job Portal System

A comprehensive, professional, full-stack Job Portal System built with the MERN stack (MongoDB, Express, React, Node.js). This project was specifically designed for a Big Data Analytics (BDA) Micro Project submission.

## Features

*   **Role-Based Access Control:** Distinct roles for Job Seekers, Employers, and Admins.
*   **Authentication:** Secure user registration and login using JWT and bcrypt.
*   **Job Seeker Module:** Search for jobs, filter by criteria (keyword, location, type), and apply to jobs. View application status in a dedicated dashboard.
*   **Employer Module:** Post new job openings, manage applications, and update application statuses (Pending, Reviewed, Shortlisted, Rejected).
*   **Admin Dashboard:** View platform analytics, including total users, active jobs, and applications. Visualizes data using interactive charts (Recharts).
*   **Modern UI/UX:** Premium Blue & White professional theme with Glassmorphism effects, built using custom Vanilla CSS. Fully responsive design.

## Tech Stack

*   **Frontend:** React (Vite), React Router, Axios, Lucide React (Icons), Recharts (Analytics).
*   **Backend:** Node.js, Express.js.
*   **Database:** MongoDB, Mongoose.
*   **Security:** JSON Web Tokens (JWT) for API route protection.

## Setup Instructions

### Prerequisites

*   Node.js installed on your machine.
*   MongoDB installed and running locally on port 27017 (or update the `MONGO_URI` in `backend/server.js` or a `.env` file).

### 1. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Seed the database with dummy data (Highly recommended for testing):
    ```bash
    npm run seed
    ```
    *This will create an Admin user (`admin@test.com`), an Employer (`employer@test.com`), and a Job Seeker (`john@test.com`). All passwords are `password123`.*
4.  Start the backend server:
    ```bash
    npm run dev
    ```
    *The API will run on `http://localhost:5000`.*

### 2. Frontend Setup

1.  Open a new terminal and navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    *The application will open in your browser, typically at `http://localhost:5173`.*

## Credentials for Dummy Data

If you ran `npm run seed`, you can log in with the following accounts (Password for all: `password123`):

*   **Admin:** `admin@test.com`
*   **Employer:** `employer@test.com`
*   **Job Seeker:** `john@test.com`
