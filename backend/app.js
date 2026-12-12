const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const env = require("./config/env");
const { databaseStatus } = require("./config/database");
const contentRoutes = require("./routes/contentRoutes");
const { notFound, errorHandler } = require("./middleware/errors");

const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || env.clientUrls.includes(origin.replace(/\/$/, ""))) return callback(null, true);
    const error = new Error("This origin is not allowed by the portfolio API.");
    error.status = 403;
    return callback(error);
  },
  methods: ["GET", "OPTIONS"],
  maxAge: 86400
}));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (request, response) => {
  const database = databaseStatus();
  response.json({
    success: true,
    data: {
      status: database.ready ? "ok" : "degraded",
      service: "jdr-portfolio-api",
      database: database.state,
      timestamp: new Date().toISOString()
    }
  });
});

app.use("/api", contentRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;

