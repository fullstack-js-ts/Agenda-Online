import validator from "validator";

export default class Contato {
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

    const nome = el.querySelector('input[name="nome"]');
    const email = el.querySelector('input[name="email"]');
    const telefone = el.querySelector('input[name="telefone"]');

    if (!nome || !email || !telefone) return;

    const nomeValue = nome.value.trim();
    const emailValue = email.value.trim();
    const telefoneValue = telefone.value.trim();

    if (!nomeValue) {
      alert("Nome é obrigatório.");
      nome.focus();
      return;
    }

    if (emailValue && !validator.isEmail(emailValue)) {
      alert("E-mail inválido.");
      email.focus();
      return;
    }

    if (!emailValue && !telefoneValue) {
      alert("Informe pelo menos um contato: e-mail ou telefone.");
      email.focus();
      return;
    }

    el.submit();
  }
}
