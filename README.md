# EduTrack - Online Course Enrollment System

Students can register, browse courses, add them to a cart, enroll and track status.
Admins can manage courses and update enrollment status.

## Tech stack
React (Vite), Node.js, Express, MySQL, REST API, JWT

## Features
- Register / Login (JWT), student and admin roles
- Course add, view, edit, delete (admin), logo upload, free courses
- Cart with total price
- Enrollment with status: Enrolled, Learning, Completed, Cancelled
- My Courses with remove option
- Light / Dark / System theme, responsive layout

## Setup
1. Run `edutrack-backend/schema.sql` in MySQL.
2. Create `edutrack-backend/.env`:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=course_enrollment
JWT_SECRET=your_long_random_secret
```

3. Backend:

```
cd edutrack-backend
npm install
npm run dev
```

4. Frontend (new terminal):

```
cd edutrack-frontend
npm install
npm run dev
```

5. Open http://localhost:5173

To make an admin, register and then run:

```
UPDATE users SET role = 'admin' WHERE email = 'your_email';
```

## API
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | Public |
| GET | /api/courses, /api/courses/:id | Public |
| POST, PUT, DELETE | /api/courses, /api/courses/:id | Admin |
| GET, POST | /api/cart | Student |
| DELETE | /api/cart/:courseId | Student |
| POST, GET | /api/enrollments | Student |
| GET | /api/enrollments/:id | Student |
| GET | /api/enrollments/all | Admin |
| PUT | /api/enrollments/:id/status | Admin |