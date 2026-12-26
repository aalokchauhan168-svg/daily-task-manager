Daily Task Manager

A full-stack task management application built using the MERN stack.

Live Demo

- Frontend: https://daily-task-manager-ten-beta.vercel.app
- Backend: https://daily-task-manager-backend-36p0.onrender.com

Features

- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Undo completed tasks
- View total, pending and completed task counts
- Store tasks in MongoDB

Technologies Used

- Frontend: React.js, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- Deployment: Vercel and Render

Project Structure

- "backend/" — API, routes and database model
- "frontend/" — React application
- "README.md" — Project documentation

API Endpoints

Method| Endpoint| Purpose
GET| "/api/tasks"| Get all tasks
POST| "/api/tasks"| Add a task
PUT| "/api/tasks/:id"| Update a task
DELETE| "/api/tasks/:id"| Delete a task

Local Setup

Backend

cd backend
npm install

Create a ".env" file inside "backend/":

MONGO_URI=your_mongodb_connection_string
PORT=5000

Start backend:

npm start

Frontend

cd frontend
npm install

Create "frontend/.env":

VITE_API_URL=http://localhost:5000

Start frontend:

npm run dev

Testing

The following major workflows were tested on the deployed application:

- Add Task — Passed
- Edit Task — Passed
- Complete Task — Passed
- Undo Task — Passed
- Delete Task — Passed
- Backend API connection — Passed

AI-Assisted Development (Code0)

AI assistance was used for backend API analysis, security review, input validation, error handling, and testing guidance. The generated suggestions were reviewed and the application workflows were tested.

Screenshots

Screenshots of the live application and its main features are to be added here.

Repository

https://github.com/aalokchauhan168-svg/daily-task-manager
