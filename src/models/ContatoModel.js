const mongoose = require("mongoose");
const validator = require("validator");

const ContatoSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  sobrenome: { type: String, default: "", trim: true },
  email: { type: String, default: "", trim: true },
  telefone: { type: String, default: "", trim: true },
  criadoEm: { type: Date, default: Date.now },

  // Identifica o proprietário do contato
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Login",
    required: true,
    immutable: true,
  },
});

const ContatoModel = mongoose.model("Contato", ContatoSchema);

function Contato(body) {
  this.body = body;
  this.errors = [];
  this.contato = null;
}

Contato.prototype.register = async function (usuarioId) {
  this.valida();

  if (this.errors.length > 0) return;

  if (!mongoose.isValidObjectId(usuarioId)) {
    this.errors.push("Usuário autenticado inválido.");
    return;
  }

  this.contato = await ContatoModel.create({
    ...this.body,
    usuario: usuarioId,
  });
};

Contato.prototype.valida = function () {
  this.cleanUp();

  if (this.body.email && !validator.isEmail(this.body.email)) {
    this.errors.push("E-mail inválido.");
  }

  if (!this.body.nome) {
    this.errors.push("Nome é um campo obrigatório.");
  }

  if (!this.body.email && !this.body.telefone) {
    this.errors.push(
      "Pelo menos um contato precisa ser enviado: e-mail ou telefone.",
    );
  }
};

Contato.prototype.cleanUp = function () {
  for (const key in this.body) {
    if (typeof this.body[key] !== "string") {
      this.body[key] = "";
    }
  }

  this.body = {
    nome: this.body.nome.trim(),
    sobrenome: this.body.sobrenome.trim(),
    email: this.body.email.trim().toLowerCase(),
    telefone: this.body.telefone.trim(),
  };
};

Contato.prototype.edit = async function (id, usuarioId) {
  if (!mongoose.isValidObjectId(id) || !mongoose.isValidObjectId(usuarioId)) {
    return;
  }

  this.valida();

  if (this.errors.length > 0) return;

  this.contato = await ContatoModel.findOneAndUpdate(
    { _id: id, usuario: usuarioId },
    { $set: this.body },
    { returnDocument: "after", runValidators: true },
  );
};

// Métodos estáticos

Contato.buscaPorId = async function (id, usuarioId) {
  if (!mongoose.isValidObjectId(id) || !mongoose.isValidObjectId(usuarioId)) {
    return null;
  }

  return ContatoModel.findOne({
    _id: id,
    usuario: usuarioId,
  });
};

Contato.buscaContatos = async function (usuarioId) {
  if (!mongoose.isValidObjectId(usuarioId)) return [];

  return ContatoModel.find({ usuario: usuarioId }).sort({ criadoEm: -1 });
};

Contato.delete = async function (id, usuarioId) {
  if (!mongoose.isValidObjectId(id) || !mongoose.isValidObjectId(usuarioId)) {
    return null;
  }

  return ContatoModel.findOneAndDelete({
    _id: id,
    usuario: usuarioId,
  });
};

module.exports = Contato;
