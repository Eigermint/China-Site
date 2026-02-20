function getTimestamp() {
  return new Date().toISOString();
}

function info(...args) {
  console.log(`[${getTimestamp()}] [INFO]`, ...args);
}

function warn(...args) {
  console.warn(`[${getTimestamp()}] [WARN]`, ...args);
}

function error(...args) {
  console.error(`[${getTimestamp()}] [ERROR]`, ...args);
}

function debug(...args) {
  console.debug(`[${getTimestamp()}] [DEBUG]`, ...args);
}

module.exports = { info, warn, error, debug };
