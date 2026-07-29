const express = require("express");
const mongoose = require("mongoose");

const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");

const AppError = require("./utils/AppError");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(express.json());

// Routes
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);

// 404 Handler
app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl}`, 404));
});

// Global Error Middleware
app.use(errorMiddleware);

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});