require("dotenv").config();

const express = require("express");
const app = express();
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const routes = require("./routes");
const path = require("path");
const helmet = require("helmet");
const { csrfSync } = require("csrf-sync");

const {
  middlewareGlobal,
  checkCsrfError,
  csrfMiddleware,
} = require("./src/middleware/middleware");

// Verificação das variáveis de ambiente
if (!process.env.CONNECTIONSTRING) {
  throw new Error("CONNECTIONSTRING não definida no .env");
}

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET não definida no .env");
}

const PORT = process.env.PORT || 3000;

// Conexão com MongoDB
mongoose
  .connect(process.env.CONNECTIONSTRING)
  .then(() => {
    app.emit("pronto");
  })
  .catch((e) => {
    console.log("Falha com a conexão:", e);
  });

// Middlewares
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        "script-src": ["'self'", "https://cdn.jsdelivr.net"],
        "style-src": ["'self'", "https://cdn.jsdelivr.net"],
      },
    },
  }),
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.resolve(__dirname, "public")));
app.use("/frontend", express.static(path.resolve(__dirname, "frontend")));

// Configuração da sessão
const sessionOptions = session({
  secret: process.env.SESSION_SECRET,
  store: MongoStore.create({
    mongoUrl: process.env.CONNECTIONSTRING,
  }),
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  },
});

app.use(sessionOptions);
app.use(flash());

// Configuração EJS
app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

// Proteção CSRF
// Proteção CSRF
const { csrfSynchronisedProtection } = csrfSync({
  getTokenFromRequest: (req) => req.body?._csrf ?? req.headers["x-csrf-token"],
});

app.use(csrfSynchronisedProtection);

// Meus próprios middlewares
app.use(middlewareGlobal);
app.use(checkCsrfError);
app.use(csrfMiddleware);
app.use(routes);

// Inicialização do servidor
app.on("pronto", () => {
  app.listen(PORT, () => {
    console.log(`Acessar http://localhost:${PORT}`);
    console.log(`Servidor executando na porta ${PORT}`);
  });
});
