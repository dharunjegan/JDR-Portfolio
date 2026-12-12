const { databaseStatus } = require("../config/database");

module.exports = function requireDatabase(request, response, next) {
  const status = databaseStatus();
  if (!status.ready) {
    request.useBundledContent = true;
  }
  return next();
};

