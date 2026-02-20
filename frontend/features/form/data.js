export async function fetchWithTimeout(data) {
  const API_URL = "/form";
  const timeout = 5000;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const responce = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      signal: controller.signal,
    });

    if (!responce.ok) {
      console.log(responce.status);
      throw new Error(`Ошибка в HTTP ответе`);
    }

    return await responce.json();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === "AbortError") {
      throw new Error(`Запрос превысил таймаут`);
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
