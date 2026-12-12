require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Basic security
app.disable("x-powered-by");

// Middleware
app.use(cors());
app.use(express.json());

// Welcome Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Collaborative Todo REST API is running"
    });
});

// Task API Routes
app.use("/api/tasks", taskRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// Global Error Handler
app.use(errorMiddleware);

// Server Configuration
const PORT = process.env.PORT || 5001;

// Start Server
const startServer = async() => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`API URL: http://localhost:${PORT}/api/tasks`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();