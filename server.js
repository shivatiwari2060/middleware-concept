require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { cofigureCors, configureCors } = require("./config/corsConfig");
const {
  requestLogger,
  addTimeStamp,
} = require("./middleware/customMiddleware");
const { globalErrorHandler } = require("./middleware/errorHandler");
const { urlVersoning } = require("./middleware/apiVersoning");
const { createBasicRateLimiter } = require("./middleware/rateLimiting");
const itemRoutes = require("./routes/item-routes");

const app = express();
const PORT = process.env.PORT || 3000;

// express JSON middleware
app.use(requestLogger);
app.use(addTimeStamp);
app.use(configureCors());
app.use(createBasicRateLimiter(2, 15 * 60 * 1000)); // 100 requests per 15 minutes
app.use(express.json());

// API versioning middleware
app.use(urlVersoning("v1"));
// Routes
app.use("/api/v1", itemRoutes);

// error handling middleware
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
