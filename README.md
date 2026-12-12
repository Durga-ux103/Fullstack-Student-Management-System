# Student Management System

A full-stack student directory built with React, Node.js, Express and MySQL. It supports create, read, update, delete and live search.

## Requirements
- Node.js 18+
- MySQL Server (and Workbench, optional)

## 1. Create the database
1. Open MySQL Workbench and connect to your local MySQL server.
2. Open `database/schema.sql`.
3. Execute the complete script. It creates `student_management`, the `students` table and three sample records.

## 2. Configure and start the backend
Open a terminal in the `backend` folder:
```bash
npm install
```
Copy `.env.example` to a new file named `.env` and set your actual MySQL password:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=student_management
```
Then run:
```bash
npm run dev
```
Backend runs at http://localhost:5000. Check http://localhost:5000/api/health.

## 3. Start the React frontend
Open a second terminal in the `frontend` folder:
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Features
- Add a student with name, email, department, year and optional phone
- View all students from MySQL
- Search by name, email or department
- Edit existing student details
- Delete a student after confirmation
- Input validation and duplicate-email handling

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students?search=` | List/search students |
| POST | `/api/students` | Create student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## GitHub submission
Upload the `backend`, `frontend`, `database` folders and this README. Do **not** upload `node_modules` or your real `.env` file. Keep `.env.example` in the repository.

## Deployment note
This project is configured for local development. Before public deployment, provision a hosted MySQL database, set environment variables on the hosting provider, deploy the backend and frontend separately, and set `VITE_API_URL` to the deployed backend API URL. Test the live CRUD flow before submitting a live-demo link.
