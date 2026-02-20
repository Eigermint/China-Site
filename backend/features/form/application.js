const logger = require("../../shared/logger");
const { sendNodeMail } = require("./data");
const { koefShoes, koefClothes, koefOther } = require("./constants");

async function sendNameEmail(data, config) {
  try {
    const p =
      data.weight / ((data.lenght * data.width * data.heigth) / 1000000);
    logger.info(`Плотность расчитана ${p}`);
    let resultCalculating;
    let foundKey;

    if (data.type === "Обувь") {
      foundKey = Object.keys(koefShoes).find((key) => koefShoes[key](p));
    } else if (data.type === "Одежда") {
      foundKey = Object.keys(koefClothes).find((key) => koefClothes[key](p));
      if (!foundKey) {
        foundKey = 370 / ((data.lenght * data.width * data.heigth) / 1000000);
      }
    } else if (data.type === "Остальное") {
      foundKey = Object.keys(koefOther).find((key) => koefOther[key](p));
      if (!foundKey) {
        foundKey = 270 / ((data.lenght * data.width * data.heigth) / 1000000);
      }
    }
    logger.info(`Найден коэффициент для расчета  ${foundKey}`);
    if (!foundKey) {
      logger.error("Не найден подходящий коэффициент для расчета");
      return null;
    }

    const coefficient = parseFloat(foundKey);
    resultCalculating = coefficient * data.weight;

    const massageOptions = {
      from: config.senderMail,
      to: data.email,
      subject: `Ваш рассчет готов ${data.name}`,
      text: `Добрый день ${data.name}! Вот ваш расчет, учитывая все указанные вами ранее данные у нас на сайте - ${resultCalculating} $ `,
    };

    logger.info("Письмо сформировано для получателя вместе с расчетом");
    return await sendNodeMail(massageOptions, config);
  } catch (error) {
    logger.error("Произошла ошибка в формировании письма из формы", error);
    return null;
  }
}
module.exports = { sendNameEmail };
