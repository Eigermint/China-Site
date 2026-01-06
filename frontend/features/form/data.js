const API_URL = "/form";

export async function sendFeedback(payload) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let msg = "Ошибка отправки";
    try {
      const data = await res.json();
      msg = data?.message || msg;
    } catch (_) {
      throw new Error(msg);
    }
  }

  return res.json().catch(() => null);
}
