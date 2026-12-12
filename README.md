# Collaborative Todo REST API

## Project Overview

The Collaborative Todo REST API is a backend application developed using Node.js, Express.js, and MongoDB. It allows users to create, retrieve, update, delete, and filter task records through RESTful API endpoints.

The application uses MongoDB Atlas for persistent data storage and Mongoose for database modelling and validation.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- JavaScript

## Project Structure

```text
collaborative-todo-api/
├── config/
│   └── db.js
├── models/
│   └── Task.js
├── controllers/
│   └── taskController.js
├── routes/
│   └── taskRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── postman/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation

1. Clone or download the project.
2. Open the project directory in VS Code.
3. Install the dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root.

5. Add your configuration:

```env
PORT=5001
MONGO_URI=your_mongodb_atlas_connection_string
```

6. Start the development server:

```bash
npm run dev
```

The API will run at:

`http://localhost:5001`

## Database Configuration

This project uses MongoDB Atlas for database storage.

Database name: `collaborative_todo_db`

Collection name: `tasks`

Mongoose automatically creates the collection when the first task is inserted.

## Task Data Model

Each task contains:

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique task identifier |
| title | String | Required task title |
| description | String | Optional task description |
| isCompleted | Boolean | Task completion status |
| dueDate | Date | Optional task deadline |
| createdAt | Date | Record creation time |
| updatedAt | Date | Last update time |

## API Endpoints

Base URL: `http://localhost:5001/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve a single task |
| PUT | /api/tasks/: