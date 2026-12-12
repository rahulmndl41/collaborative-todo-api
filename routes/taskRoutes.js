const express = require("express");
const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// POST - Create a new task
router.post("/", createTask);

// GET - Retrieve all tasks
router.get("/", getAllTasks);

// GET - Retrieve a single task
router.get("/:id", getTaskById);

// PUT - Update an existing task
router.put("/:id", updateTask);

// PATCH - Partially update an existing task
router.patch("/:id", updateTask);

// DELETE - Delete an existing task
router.delete("/:id", deleteTask);

module.exports = router;