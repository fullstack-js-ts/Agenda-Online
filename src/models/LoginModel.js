const mongoose = require("mongoose");
const validator = require("validator");
const bcryptjs = require("bcryptjs");

const LoginSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const LoginModel = mongoose.model("Login", LoginSchema);

class Login {
  constructor(body) {
    this.body = body;
    this.errors = [];
    this.user = null;
  }

  cleanUp() {
    const email =
      typeof this.body.email === "string"
        ? this.body.email.trim().toLowerCase()
        : "";

    const password =
      typeof this.body.password === "string" ? this.body.password : "";

    this.body = { email, password };
  }

  validaEmail() {
    if (!validator.isEmail(this.body.email)) {
      this.errors.push("E-mail inválido.");
    }
  }

  validaLogin() {
    this.cleanUp();
    this.validaEmail();

    if (!this.body.password || this.body.password.length > 20) {
      this.errors.push("Senha inválida.");
    }
  }

  validaCadastro() {
    this.cleanUp();
    this.validaEmail();

    if (this.body.password.length < 8 || this.body.password.length > 20) {
      this.errors.push("A senha precisa ter entre 8 e 20 caracteres.");
    }
  }

  async login() {
    this.validaLogin();

    if (this.errors.length > 0) return;

    this.user = await LoginModel.findOne({
      email: this.body.email,
    });

    if (!this.user) {
      this.errors.push("E-mail ou senha inválidos.");
      return;
    }

    const senhaValida = await bcryptjs.compare(
      this.body.password,
      this.user.password,
    );

    if (!senhaValida) {
      this.errors.push("E-mail ou senha inválidos.");
      this.user = null;
    }
  }

  async register() {
    this.validaCadastro();

    if (this.errors.length > 0) return;

    const usuarioExistente = await LoginModel.findOne({
      email: this.body.email,
    });

    if (usuarioExistente) {
      this.errors.push("Usuário já existe.");
      return;
    }

    const salt = await bcryptjs.genSalt(12);

    this.body.password = await bcryptjs.hash(this.body.password, salt);

    try {
      this.user = await LoginModel.create(this.body);
    } catch (e) {
      if (e.code === 11000) {
        this.errors.push("Usuário já existe.");
        return;
      }

      throw e;
    }
  }
}

module.exports = Login;
