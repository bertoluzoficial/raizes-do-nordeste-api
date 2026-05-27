const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient({
  datasourceUrl: "file:./dev.db",
});

const canaisPermitidos = ["APP", "TOTEM", "BALCAO", "PICKUP", "WEB"];

const cadastrarPedido = async (req, res) => {
  try {
    const {
      usuarioId,
      unidadeId,
      statusPedido,
      canalPedido,
      valorTotal,
    } = req.body;

    if (
      !usuarioId ||
      !unidadeId ||
      !statusPedido ||
      !canalPedido ||
      !valorTotal
    ) {
      return res.status(400).json({
        erro: "Todos os campos são obrigatórios",
      });
    }

    if (!canaisPermitidos.includes(canalPedido)) {
      return res.status(400).json({
        erro: "canalPedido inválido",
        canaisPermitidos,
      });
    }

    const pedido = await prisma.pedido.create({
      data: {
        usuarioId,
        unidadeId,
        statusPedido,
        canalPedido,
        valorTotal,
      },
    });

    return res.status(201).json({
      mensagem: "Pedido cadastrado com sucesso",
      pedido,
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao cadastrar pedido",
      detalhes: error.message,
    });
  }
};

const listarPedidos = async (req, res) => {
  try {
    const { canalPedido } = req.query;

    const filtro = {};

    if (canalPedido) {
      if (!canaisPermitidos.includes(canalPedido)) {
        return res.status(400).json({
          erro: "canalPedido inválido",
          canaisPermitidos,
        });
      }

      filtro.canalPedido = canalPedido;
    }

    const pedidos = await prisma.pedido.findMany({
      where: filtro,
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
            telefone: true,
            perfil: true,
          },
        },
      },
    });

    return res.status(200).json(pedidos);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao listar pedidos",
      detalhes: error.message,
    });
  }
};

const deletarPedido = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.pedido.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      mensagem: "Pedido deletado com sucesso",
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao deletar pedido",
      detalhes: error.message,
    });
  }
};

const atualizarStatusPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const { statusPedido } = req.body;

    const pedidoAtualizado = await prisma.pedido.update({
      where: {
        id: Number(id),
      },
      data: {
        statusPedido,
      },
    });

    return res.status(200).json({
      mensagem: "Status do pedido atualizado com sucesso",
      pedido: pedidoAtualizado,
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao atualizar pedido",
      detalhes: error.message,
    });
  }
};

module.exports = {
  cadastrarPedido,
  listarPedidos,
  deletarPedido,
  atualizarStatusPedido,
};