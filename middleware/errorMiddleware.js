const errorMiddleware = (err, req, res, next) => {
    console.error(err);

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid resource ID"
        });
    }

    // MongoDB validation errors
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    // Duplicate database entries
    if (err.code === 11000) {
        return res.status(400).json({
            success: false,
            message: "Duplicate value detected"
        });
    }

    // Unexpected server errors
    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = errorMiddleware;