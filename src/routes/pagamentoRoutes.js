const express = require("express");

const pagamentoController = require("../controllers/pagamentoController");
const autenticarToken = require("../middlewares/authMiddleware");
const autorizarPerfil = require("../middlewares/roleMiddleware");

const router = express.Router();

router.get(
  "/",
  autenticarToken,
  autorizarPerfil("admin"),
  pagamentoController.listar
);

router.post(
  "/",
  autenticarToken,
  autorizarPerfil("cliente", "admin"),
  pagamentoController.criar
);

module.exports = router;