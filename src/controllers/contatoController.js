const Contato = require("../models/ContatoModel");

exports.index = (req, res) => {
  res.render("contato", {
    contato: {},
  });
};

exports.register = async (req, res) => {
  try {
    const contato = new Contato(req.body);

    await contato.register(req.session.user._id);

    if (contato.errors.length > 0) {
      req.flash("errors", contato.errors);
      return req.session.save((err) => {
        if (err) return res.status(500).render("404");
        res.redirect("/contato/index");
      });
    }

    req.flash("success", "Contato cadastrado com sucesso!");

    req.session.save((err) => {
      if (err) return res.status(500).render("404");
      res.redirect(`/contato/index/${contato.contato._id}`);
    });
  } catch (e) {
    console.log(e);
    return res.status(500).render("404");
  }
};

exports.editIndex = async (req, res) => {
  try {
    if (!req.params.id) return res.status(404).render("404");

    const contato = await Contato.buscaPorId(
      req.params.id,
      req.session.user._id,
    );

    if (!contato) return res.status(404).render("404");

    res.render("contato", { contato });
  } catch (e) {
    console.log(e);
    return res.status(500).render("404");
  }
};

exports.edit = async (req, res) => {
  try {
    if (!req.params.id) return res.status(404).render("404");

    const contato = new Contato(req.body);

    await contato.edit(req.params.id, req.session.user._id);

    if (contato.errors.length > 0) {
      req.flash("errors", contato.errors);

      return req.session.save((err) => {
        if (err) return res.status(500).render("404");
        res.redirect(`/contato/index/${req.params.id}`);
      });
    }

    if (!contato.contato) return res.status(404).render("404");

    req.flash("success", "Contato editado com sucesso!");

    req.session.save((err) => {
      if (err) return res.status(500).render("404");
      res.redirect(`/contato/index/${contato.contato._id}`);
    });
  } catch (e) {
    console.log(e);
    return res.status(500).render("404");
  }
};

exports.delete = async (req, res) => {
  try {
    if (!req.params.id) return res.status(404).render("404");

    const contato = await Contato.delete(req.params.id, req.session.user._id);

    if (!contato) return res.status(404).render("404");

    req.flash("success", "Contato apagado com sucesso!");

    req.session.save((err) => {
      if (err) return res.status(500).render("404");
      res.redirect("/");
    });
  } catch (e) {
    console.log(e);
    return res.status(500).render("404");
  }
};
