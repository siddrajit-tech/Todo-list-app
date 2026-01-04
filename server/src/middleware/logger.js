const fs = require("fs");
const fsPromises = require("fs").promises;
const { v4: uuid } = require("uuid");
const path = require("path");
const { format } = require("date-fns");

async function logEvents(message, logFile) {
  const dateItem = `${format(new Date(), "yyyyMMdd\tHH:mm:ss")}`;
  const logItem = `${dateItem}\t${uuid()}\t${message}\n`;

  try {
    if (!fs.existsSync(path.join(__dirname, "..", "logs"))) {
      await fsPromises.mkdir(path.join(__dirname, "..", "logs"));
    }

    await fsPromises.appendFile(
      path.join(__dirname, "..", "logs", logFile),
      logItem
    );
  } catch (error) {
    console.error(error);
  }
}

function logger(req, res, next) {
  logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`, "reqLog.txt");
  console.log(`${req.method} ${req.path}`);
  next();
}

module.exports = { logger, logEvents };
