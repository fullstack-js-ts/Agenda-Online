import validator from "validator";

export default class Login {
  constructor(formClass) {
    this.form = document.querySelector(formClass);
  }

  init() {
    this.events();
  }

  events() {
    if (!this.form) return;

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.validate(e);
    });
  }

  validate(e) {
    const el = e.target;
    const emailInput = el.querySelector('input[name="email"]');
    const passwordInput = el.querySelector('input[name="password"]');

    if (!emailInput || !passwordInput) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!validator.isEmail(email)) {
      alert("Você digitou um E-mail inválido!");
      emailInput.focus();
      return;
    }

    const isCadastro = el.matches(".form-cadastro");
    const minimo = isCadastro ? 8 : 1;

    if (password.length < minimo || password.length > 20) {
      alert(
        isCadastro
          ? "A senha precisa ter entre 8 e 20 caracteres."
          : "A senha precisa ter entre 1 e 20 caracteres.",
      );
      passwordInput.focus();
      return;
    }

    el.submit();
  }
}
