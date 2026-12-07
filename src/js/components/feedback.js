class Feedback {
  constructor() {
    this.form = document.getElementById("my-form");
    this.status = document.getElementById("my-form-status");
    if (!this.form || !this.status) return;
    this.button = this.form.querySelector('button[type="submit"]');
    this.form.addEventListener("submit", (event) => this.submit(event));
  }

  setStatus(message, state) {
    this.status.textContent = message;
    this.status.dataset.state = state;
  }

  async submit(event) {
    event.preventDefault();
    if (this.button.disabled) return;
    this.button.disabled = true;
    this.form.setAttribute("aria-busy", "true");
    this.setStatus("Отправляем сообщение…", "pending");
    try {
      const response = await fetch(this.form.action, {
        method: this.form.method,
        body: new FormData(this.form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        this.setStatus("Не удалось отправить сообщение. Проверьте данные и попробуйте ещё раз или воспользуйтесь другим способом связи.", "error");
        return;
      }
      this.form.reset();
      this.setStatus("Спасибо! Ваше сообщение отправлено.", "success");
    } catch {
      this.setStatus("Не удалось отправить сообщение. Проверьте подключение к интернету и попробуйте ещё раз.", "error");
    } finally {
      this.form.removeAttribute("aria-busy");
      this.button.disabled = false;
    }
  }
}

export default Feedback;
