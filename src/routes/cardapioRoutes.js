const express = require("express");

const router = express.Router();

const {
  listarCardapioPorUnidade,
} = require("../controllers/cardapioController");

router.get("/unidade/:unidadeId", listarCardapioPorUnidade);

module.exports = router;