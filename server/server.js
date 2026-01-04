const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;
const dotenv = require("dotenv");
const cors = require("cors");
const corsOptions = require("./src/config/cors");
const todoRoutes = require("./src/routes/todoRoutes");
const { connectDb } = require("./src/config/db");
const helmet = require("helmet");
const { logger } = require("./src/middleware/logger");
const errorHandler = require("./src/middleware/errorHandler");

// Middleware
app.use(express.json());
app.use(helmet());
dotenv.config();
app.use(cors(corsOptions));
app.use(logger);

// Routes
app.use("/todos", todoRoutes);

// Error Handler Middleware
app.use(errorHandler);

// DB connection
connectDb().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});
