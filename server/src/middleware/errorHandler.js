const { logEvents } = require("./logger");

function errorHandler(err, req, res, next) {
  logEvents(`${err.name}: ${err.message}`, "errLog.txt");
  console.error(err.stack);
  const status = err.statusCode || 500;
  res.status(status).send(err.message);
}

module.exports = errorHandler;
