import { fetchWithTimeout } from "./data.js";

export async function submitFeedback(data) {
  if (!data.name || data.name.length < 2 || data.name.length > 30) {
    throw new Error("ФИО должно быть минимум 2 символа и не больне 30");
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error("Введите корректый Email");
  }

  console.log(data.type);

  const allowedTypes = ["Одежда", "Обувь", "Другое"];
  if (!allowedTypes.includes(data.type)) {
    throw new Error("Выберите тип товара");
  }

  const checkPositiveNumber = (value, label) => {
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error(`Введите ${label} товара`);
    }
  };

  checkPositiveNumber(data.heigth, "высоту");
  checkPositiveNumber(data.width, "ширину");
  checkPositiveNumber(data.lenght, "длинну");
  checkPositiveNumber(data.weight, "вес");

  return fetchWithTimeout(data);
}
