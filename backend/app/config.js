const dotenv = require("dotenv");
const logger = require("../shared/logger");

dotenv.config();

function getRequiredEnv(name) {
  const value = process.env[name];
  if (value === undefined || value === "") {
    logger.error(
      `У вас не указана обязательная переменная ${name} в файле .env`
    );
    throw new Error(`Пожалуйста укажите ${name}`);
  }
  return value;
}

function getOptinalEnv(name, defaultValue) {
  const value = process.env[name];
  if (value === undefined || value === "") {
    logger.warn(
      `У вас не указана опциональная переменная ${name} в файле .env. Будет использовано значение по умолчанию`
    );
    return defaultValue;
  }
  return value;
}

const config = {
  port: getRequiredEnv("PORT"),
  adminMail: getRequiredEnv("ADMIN_MAIL"),
  senderMail: getRequiredEnv("SENDER_MAIL"),
  senderPass: getRequiredEnv("SENDER_PASS"),
};

module.exports = { getRequiredEnv, getOptinalEnv, config };
