Daily Task Manager

A simple and user-friendly Task Management Application built using the MERN Stack.

Project Overview

Daily Task Manager helps users manage their daily tasks efficiently. Users can add, edit, delete, and mark tasks as completed.

Features

- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Undo completed tasks
- View total, pending, and completed task counts
- Store tasks in MongoDB
- Responsive user interface

Technologies Used

Frontend:

- React.js
- Vite
- CSS

Backend:

- Node.js
- Express.js

Database:

- MongoDB
- Mongoose

Project Structure

daily-task-manager/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md

Installation and Setup

1. Clone the Repository

git clone https://github.com/aalokchauhan168-svg/daily-task-manager.git
cd daily-task-manager

2. Setup Backend

cd backend
npm install

Create a ".env" file inside the backend folder and add your MongoDB connection string:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Start the backend:

node server.js

3. Setup Frontend

Open another terminal:

cd frontend
npm install
npm run dev

Open the local URL displayed in the terminal.

API Endpoints

Method| Endpoint| Description
GET| /api/tasks| Get all tasks
POST| /api/tasks| Add a task
PUT| /api/tasks/:id| Update a task
DELETE| /api/tasks/:id| Delete a task

Author

Daily Task Manager Project