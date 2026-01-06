const logger = require("../shared/logger");
const express = require("express");
const { nameEmail } = require("../features/form/presentation/presentation");
const { strictLimiter, apiLimiter } = require("./antidd");
const cors = require("cors");

function startServer(config) {
  const app = express();

  app.use(cors());
  logger.info('Middleware cors готова к работе')
  app.use(express.static("public"));
  logger.info('Middware static готова к работе')
  app.use(express.json());
  logger.info('Middleware exp.json готова к работе')
  app.use("/health", apiLimiter);
  logger.info(
    "Лимитер для главной страницы подключен: 100 запросов в 1 минуту"
  );
  app.use("/form", strictLimiter);
  logger.info("Лимитер для заявок подключен: 3 запросов в 1 минуту");

  app.use('/calculate', strictLimiter)
  logger.info("Лимитер для расчетов подключен: 3 запросов в 1 минуту");
  
  app.get("/health", (req, res) => {
    logger.info("Осущетвлен GET запрос по пути /health");
    res.status(200).json({ status: "OK" });
  });

  nameEmail(app, config);
  logger.info('Фича form готова к работе')

  app.listen(config.port, "0.0.0.0", () => {
    logger.info("Server is running");
  });
}

module.exports = { startServer };
