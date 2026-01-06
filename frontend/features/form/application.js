import { sendFeedback } from "./data.js";

export function submitFeedback(data) {
  if (!data.name || data.name.length < 2 || data.name.length > 30) {
    throw new Error("ФИО должно быть минимум 2 символа и не больне 30");
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error("Введите корректый Email");
  }
  if (!data.message || data.message.length < 10 || data.message.length > 60) {
    throw new Error("Сообщение болжно быть минимум 10 символов и не больше 60");
  }

  return sendFeedback({
    name: data.name,
    email: data.email,
    message: data.message,
  });
}
