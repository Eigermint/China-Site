import { submitFeedback } from "./application.js";

export function initFeedbackForm() {
  const form = document.querySelector("#feedbackForm");
  if (!form) return;

  const statusEl = document.querySelector("#formStatus");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (statusEl) statusEl.textContent = "";

    const data = {
      name: (form.elements["full_name"]?.value || "").trim(),
      email: (form.elements["email"]?.value || "").trim(),
      type: (form.elements["type"]?.value || "").trim(),
      heigth: Number(form.elements["height"]?.value),
      width: Number(form.elements["width"]?.value),
      lenght: Number(form.elements["lenght"]?.value),
      weight: Number(form.elements["weight"]?.value),
    };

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
