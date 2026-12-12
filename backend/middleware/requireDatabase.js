const { databaseStatus } = require("../config/database");

module.exports = function requireDatabase(request, response, next) {
  const status = databaseStatus();
  if (!status.ready) {
    return response.status(503).json({
      success: false,
      error: "Portfolio data is temporarily unavailable because MongoDB is not connected.",
      database: status.state
    });
  }
  return next();
};

