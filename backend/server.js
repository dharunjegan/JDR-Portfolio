const mongoose = require("mongoose");
const app = require("./app");
const env = require("./config/env");
const { connectDatabase } = require("./config/database");

// Express API entry point for the JDR MERN portfolio.
let server;

async function start() {
  const connected = env.mongoUri ? await connectDatabase(env.mongoUri) : false;
  if (!connected) {
    console.warn("MongoDB is not connected. The API will serve its verified bundled portfolio content.");
  }
  server = app.listen(env.port, () => console.log(`JDR portfolio API listening on port ${env.port}.`));
}

async function shutdown(signal) {
  console.log(`${signal} received. Closing the portfolio API.`);
  if (server) await new Promise((resolve) => server.close(resolve));
  if (mongoose.connection.readyState !== 0) await mongoose.connection.close();
  process.exit(0);
}

["SIGINT", "SIGTERM"].forEach((signal) => process.on(signal, () => shutdown(signal)));
process.on("unhandledRejection", (error) => {
  console.error("Unhandled promise rejection:", error.message);
  shutdown("unhandledRejection");
});

start().catch((error) => {
  console.error("Portfolio API failed to start:", error.message);
  process.exit(1);
});

