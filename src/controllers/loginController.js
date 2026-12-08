const Login = require("../models/LoginModel");

exports.index = (req, res) => {
  if (req.session.user) return res.render("login-logado");
  res.render("login");
};

exports.register = async (req, res) => {
  try {
    const login = new Login(req.body);
    await login.register();

    if (login.errors.length > 0) {
      req.flash("errors", login.errors);
      req.session.save(() => {
        return res.redirect("/login/index");
      });
      return;
    }

    req.flash("success", "Seu usuário foi criado com sucesso.");
    req.session.save(() => {
      return res.redirect("/login/index");
    });
  } catch (e) {
    console.log(e);
    return res.render("404");
  }
};

exports.login = async (req, res) => {
  try {
    const login = new Login(req.body);
    await login.login();

    if (login.errors.length > 0) {
      req.flash("errors", login.errors);
      req.session.save(() => {
        return res.redirect("/login/index");
      });
      return;
    }

    req.session.regenerate((err) => {
      if (err) {
        console.log("Erro ao regenerar sessão:", err);
        return res.status(500).render("404");
      }

      req.session.user = {
        _id: login.user._id,
        email: login.user.email,
      };

      req.flash("success", "Você entrou em sua conta.");

      req.session.save((err) => {
        if (err) {
          console.log("Erro ao salvar sessão:", err);
          return res.status(500).render("404");
        }

        return res.redirect("/login/index");
      });
    });
  } catch (e) {
    console.log(e);
    return res.render("404");
  }
};

exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.log("Erro ao encerrar sessão:", err);
      return res.status(500).render("404");
    }

    res.clearCookie("connect.sid");
    return res.redirect("/");
  });
};
