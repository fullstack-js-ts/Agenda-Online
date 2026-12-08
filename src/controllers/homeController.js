const Contato = require("../models/ContatoModel");

exports.index = async (req, res) => {
  try {
    const contatos = req.session.user
      ? await Contato.buscaContatos(req.session.user._id)
      : [];

    res.render("index", { contatos });
  } catch (e) {
    console.log(e);
    return res.status(500).render("404");
  }
};
