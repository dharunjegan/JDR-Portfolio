const dotenv = require("dotenv");

dotenv.config();

const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jdr_portfolio",
  clientUrls: (process.env.CLIENT_URL || "http://localhost:3000")
    .split(",")
    .map((value) => value.trim().replace(/\/$/, ""))
    .filter(Boolean)
};

if (!Number.isInteger(env.port) || env.port < 1 || env.port > 65535) {
  throw new Error("PORT must be a valid TCP port number.");
}

if (env.nodeEnv === "production") {
  ["MONGO_URI", "CLIENT_URL"].forEach((key) => {
    if (!process.env[key]) throw new Error(`${key} is required in production.`);
  });
}

module.exports = env;

