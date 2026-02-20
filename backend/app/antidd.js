const rateLimit = require("express-rate-limit");

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: "Слишком много запросов к API" },
});

const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  message: { error: "Превышен лимит запросов" },
});

module.exports = { apiLimiter, strictLimiter };
