const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const usuarioRoutes = require("./routes/usuarioRoutes");
const pedidoRoutes = require("./routes/pedidoRoutes");
const pagamentoRoutes = require("./routes/pagamentoRoutes");
const cardapioRoutes = require("./routes/cardapioRoutes");
const express = require("express");

const app = express();

app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Raízes do Nordeste",
      version: "1.0.0",
      description: "Documentação da API do projeto final",
    },
  },
  apis: ["src/routes/*.js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocs)
);

app.use("/usuarios", usuarioRoutes);
app.use("/pedidos", pedidoRoutes);
app.use("/pagamentos", pagamentoRoutes);
app.use("/cardapio", cardapioRoutes);
app.get("/", (req, res) => {
  res.json({
    message: "API Raízes do Nordeste funcionando 🚀",
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});