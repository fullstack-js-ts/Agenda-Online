exports.middlewareGlobal = (req, res, next) => {
  res.locals.errors = req.flash("errors");
  res.locals.success = req.flash("success");
  res.locals.user = req.session ? req.session.user : null;
  next();
};

exports.testandoMiddleware = (req, res, next) => {
  next();
};

exports.checkCsrfError = (err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    console.log("Erro de validação CSRF:", err.message);
    res.locals.user = req.session ? req.session.user : null;
    return res.status(403).render("404");
  }

  next(err);
};

exports.csrfMiddleware = (req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  next();
};

exports.loginRequired = (req, res, next) => {
  if (!req.session.user) {
    req.flash("errors", "Você precisa fazer login.");
    req.session.save(() => res.redirect("/"));
    return;
  }

  next();
};
