# EduTrack – Online Course Enrollment System

EduTrack is a full-stack online course enrollment web application where students can browse courses publicly, register/login on demand to enroll, manage their cart, and track enrollment status, while admins manage courses and enrollments.

## Live Demo
- **Frontend:** https://thulasidhasan-hub.github.io/edutrack/
- **Backend API:** https://edutrack-6wpl.onrender.com/api

## Tech Stack
- **Frontend:** React (deployed on GitHub Pages via `gh-pages`)
- **Backend:** Node.js, Express, JWT authentication (deployed on Render)
- **Database:** MySQL / TiDB Cloud

## Features
- **Public Course Browsing:** View available courses, prices (free & paid), and remaining seats without logging in.
- **On-Demand Authentication:** Register/Login modal triggered when users click **Add to cart** or **Login / Register**.
- **Student Flow:** Add courses to cart, enroll, and view enrolled courses under **My Courses**.
- **Admin Dashboard:** Add new courses (with image upload or auto-generated category icons) and manage/update student enrollment statuses.

## API Endpoints
- `POST /api/auth/register` & `POST /api/auth/login` – JWT authentication
- `GET /api/courses` – Public course listing (`POST` for admin course creation)
- `/api/cart` – Cart management
- `/api/enrollments` – Enrollment creation and admin status updates

## Local Setup

### 1. Backend
```bash
cd edutrack-backend
npm install
# Configure .env with DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT, DB_SSL, and JWT_SECRET
npm start
