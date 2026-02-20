const logger = require("../../shared/logger");
const nodemailer = require("nodemailer");

async function sendNodeMail(massageOptions, config) {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.yandex.ru",
      port: 587,
      secure: false,
      family: 6,
      auth: {
        user: config.senderMail,
        pass: config.senderPass,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 15000,
    });

    const info = await transporter.sendMail(massageOptions);
    logger.info("Письмо отправлено получателю");

    return {
      send: true,
      messageId: info.messageId,
      status: 200,
    };
  } catch (error) {
    logger.error("Произошла ошибка при отправке данных формы", error);
    throw {
      send: false,
      status: 500,
    };
  }
}

module.exports = { sendNodeMail };
