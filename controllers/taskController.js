const mongoose = require("mongoose");
const Task = require("../models/Task");

// Validate task ID
const validateTaskId = (id, res) => {
    if (!mongoose.isValidObjectId(id)) {
        res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
        return false;
    }

    return true;
};

// CREATE TASK
const createTask = async(req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        if (title.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Title cannot exceed 100 characters"
            });
        }

        if (description !== undefined && typeof description !== "string") {
            return res.status(400).json({
                success: false,
                message: "Description must be a string"
            });
        }

        if (isCompleted !== undefined && typeof isCompleted !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "isCompleted must be a boolean"
            });
        }

        if (
            dueDate !== undefined &&
            dueDate !== null &&
            (typeof dueDate !== "string" || isNaN(Date.parse(dueDate)))
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid due date"
            });
        }

        const task = await Task.create({
            title: title.trim(),
            description,
            isCompleted,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL TASKS
const getAllTasks = async(req, res, next) => {
    try {
        const filter = {};

        if (req.query.completed !== undefined) {
            if (!["true", "false"].includes(req.query.completed)) {
                return res.status(400).json({
                    success: false,
                    message: "Completed must be true or false"
                });
            }

            filter.isCompleted = req.query.completed === "true";
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


// GET SINGLE TASK
const getTaskById = async(req, res, next) => {
    try {
        if (!validateTaskId(req.params.id, res)) return;

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE TASK
const updateTask = async(req, res, next) => {
    try {
        if (!validateTaskId(req.params.id, res)) return;

        const allowedFields = [
            "title",
            "description",
            "isCompleted",
            "dueDate"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one valid field to update"
            });
        }

        if (updates.title !== undefined) {
            if (typeof updates.title !== "string" || !updates.title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Task title cannot be empty"
                });
            }

            updates.title = updates.title.trim();

            if (updates.title.length > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Title cannot exceed 100 characters"
                });
            }
        }

        if (
            updates.description !== undefined &&
            typeof updates.description !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Description must be a string"
            });
        }

        if (
            updates.isCompleted !== undefined &&
            typeof updates.isCompleted !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message: "isCompleted must be a boolean"
            });
        }

        if (
            updates.dueDate !== undefined &&
            updates.dueDate !== null &&
            (typeof updates.dueDate !== "string" || isNaN(Date.parse(updates.dueDate)))
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid due date"
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates, {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// DELETE TASK
const deleteTask = async(req, res, next) => {
    try {
        if (!validateTaskId(req.params.id, res)) return;

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// EXPORT CONTROLLERS
module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};