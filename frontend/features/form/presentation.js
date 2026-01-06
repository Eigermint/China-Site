import { submitFeedback } from "./application.js";

export function initFeedbackForm() {
  const form = document.querySelector("#feedbackForm");
  if (!form) return;

  const statusEl = document.querySelector("#formStatus");

  form.addEventListener("submit", async (el) => {
    el.preventDefault();

    const data = {
      name: (form.elements["full_name"]?.value || "").trim(),
      email: (form.elements["email"]?.value || "").trim(),
      message: (form.elements["message"]?.value || "").trim(),
    };

    if (statusEl) statusEl.textContent = "";

    try {
      const result = await submitFeedback(data);
      console.log("SERVER RESULT:", result);
      form.reset();
      if (statusEl) statusEl.textContent = "Заявка отправлена!";
    } catch (error) {
      if (statusEl) statusEl.textContent = error.message || "Ошибка отправки!";
      console.error(error);
    }
  });
}
