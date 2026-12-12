function notFound(request, response) {
  response.status(404).json({ success: false, error: `Route not found: ${request.method} ${request.originalUrl}` });
}

function errorHandler(error, request, response, next) {
  if (response.headersSent) return next(error);
  const status = error.status || (error.name === "ValidationError" ? 400 : 500);
  const body = { success: false, error: status === 500 ? "The server could not complete this request." : error.message };
  if (process.env.NODE_ENV !== "production" && status === 500) body.detail = error.message;
  response.status(status).json(body);
}

module.exports = { notFound, errorHandler };

