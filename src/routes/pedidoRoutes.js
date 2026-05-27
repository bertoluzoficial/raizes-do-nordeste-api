const autorizarPerfil = require("../middlewares/roleMiddleware");

const autenticarToken = require("../middlewares/authMiddleware");

const express = require("express");

const router = express.Router();

const {
  cadastrarPedido,
  listarPedidos,
  deletarPedido,
  atualizarStatusPedido,
} = require("../controllers/pedidoController");

/**
 * @swagger
 * /pedidos:
 *   post:
 *     summary: Cadastrar pedido
 *     tags: [Pedidos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               descricao:
 *                 type: string
 *               valor:
 *                 type: number
 *               status:
 *                 type: string
 *               usuarioId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Pedido cadastrado com sucesso
 */
router.post(
  "/",
  autenticarToken,
  autorizarPerfil("cliente"),
  cadastrarPedido
);

/**
 * @swagger
 * /pedidos:
 *   get:
 *     summary: Listar pedidos
 *     tags: [Pedidos]
 *     responses:
 *       200:
 *         description: Lista de pedidos
 */
router.get(
  "/",
  autenticarToken,
  autorizarPerfil("cliente", "admin"),
  listarPedidos
);

/**
 * @swagger
 * /pedidos/{id}:
 *   delete:
 *     summary: Deletar pedido
 *     tags: [Pedidos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pedido deletado com sucesso
 */
router.delete(
  "/:id",
  autenticarToken,
  autorizarPerfil("admin"),
  deletarPedido
);

/**
 * @swagger
 * /pedidos/{id}:
 *   put:
 *     summary: Atualizar status do pedido
 *     tags: [Pedidos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Status atualizado com sucesso
 */
router.put(
  "/:id",
  autenticarToken,
  autorizarPerfil("admin"),
  atualizarStatusPedido
);

module.exports = router;