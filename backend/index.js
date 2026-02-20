const logger = require("./shared/logger");
let config = null;
let startServer = null;

try {
  ({ config } = require("./app/config"));
  logger.info("Модуль config успешно загружен");
  logger.debug({ config });
  ({ startServer } = require("./app/server"));
  logger.info("Модуль server успешно загружен");
} catch (error) {
  logger.error("Критическая ошибка при загрузке модулей", error);
  process.exit(1);
}

try {
  startServer(config);
  logger.info("Сервер успешно запущен");
} catch (error) {
  logger.error("Критическая ошибка при запуске приложения", error);
  process.exit(1);
}
