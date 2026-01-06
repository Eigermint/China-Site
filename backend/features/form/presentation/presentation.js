const logger = require("../../../shared/logger");
const { sendNameEmail } = require("../application");
const constants = require("../constants");

function nameEmail(app, config) {
  app.post("/form", async (req, res) => {
    try {
      const data = {
        name: req.body?.name,
        email: req.body?.email,
        weight: req.body?.weight,
        length: req.body?.length,
        width: req.body?.width,
        height: req.body?.height,
        type: req.body?.type,
      };

      if (!data.name || !data.email) {
        logger.error("Пользователь не ввел имя или почту или сообщение ");
        return res.status(400).json({
          error: "Не указана почта или имя или сообщение",
        });
      } else if (
        !data.weight ||
        !data.length ||
        !data.width ||
        !data.height ||
        !data.type
      ) {
        logger.error("Пользователь не заполнил одно из полей для расчета");
        return res.status(400).json({
          error: "Не получены ключевые данные для расчета",
        });
      } else if (
        typeof data.weight !== "number" ||
        typeof data.length !== "number" ||
        typeof data.width !== "number" ||
        typeof data.height !== "number" ||
        typeof data.type !== "string"
      ) {
        logger.error(
          "Данные предоставленные пользователем невозможно использовать для расчета"
        );
        return res.status(400).json({
          error: "Полученные данные не подходят для расчета",
        });
      } else if (!constants.types.includes(data.type)) {
        logger.error("Указан вид товара, который мы не расчитываем");
        return res.status(400).json({
          error: "Получен не верный тип товара",
        });
      }

      const result = await sendNameEmail(data, config);

      logger.info(
        `Отправлен JSON с Именем ${data.name} и почтой ${data.email} с данными для рассчета`
      );
      res.status(200).json({
        ok: true,
        massage: result,
      });
    } catch (error) {
      logger.error(
        "Произошла ошибка при обработке данных form на сервере",
        error
      );
      return res.status(500).json({
        ok: false,
        error: "failed to send email",
      });
    }
  });
}

module.exports = { nameEmail };
