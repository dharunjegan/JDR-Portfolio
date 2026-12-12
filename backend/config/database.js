const mongoose = require("mongoose");

let lastError = null;

async function connectDatabase(uri) {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4500 });
    lastError = null;
    return true;
  } catch (error) {
    lastError = error;
    return false;
  }
}

function databaseStatus() {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  return {
    state: states[mongoose.connection.readyState] || "unknown",
    ready: mongoose.connection.readyState === 1,
    error: lastError ? "MongoDB is unavailable. Start MongoDB Community Server and retry." : null
  };
}

module.exports = { connectDatabase, databaseStatus };

