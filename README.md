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
- **Search & Category Filtering:** Filter courses dynamically by category (`Web`, `Backend`, `Database`, `Programming`) and search by name.
- **Course Details Expand:** Click any course card to view its category and full description.
- **On-Demand Authentication:** Register/Login modal triggered when users click **Add to cart** or **Login / Register**.
- **Student Flow:** Add courses to cart, enroll, and view enrolled courses under **My Courses**.
- **Admin Dashboard:** Add new courses (with image upload or auto-generated icons) and manage student enrollment statuses.

## Local Setup

### 1. Backend
```bash
cd edutrack-backend
npm install
# Configure .env with DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT, DB_SSL, and JWT_SECRET
npm start
