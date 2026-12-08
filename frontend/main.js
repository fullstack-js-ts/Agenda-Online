import "core-js/stable";
import "regenerator-runtime";

import Contato from "./modules/Contato";
import Login from "./modules/Login";

import "./assets/css/style.css";

// Confirmação antes de excluir um contato
document.addEventListener("submit", (e) => {
  if (!e.target.matches(".form-delete")) return;

  const confirmou = window.confirm(
    "Tem certeza de que deseja excluir este contato?",
  );

  if (!confirmou) {
    e.preventDefault();
  }
});

// Inicialização dos módulos
const login = new Login(".form-login");
const cadastro = new Login(".form-cadastro");
const contato = new Contato(".form-contato");

login.init();
cadastro.init();
contato.init();
