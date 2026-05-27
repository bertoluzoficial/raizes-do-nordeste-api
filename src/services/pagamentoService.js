const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

exports.listar = async () => {
  return {
    mensagem: "Service de pagamento funcionando"
  };
};

exports.criar = async (dados) => {
  const pagamento = await prisma.pagamento.create({
    data: {
      pedidoId: dados.pedidoId,
      metodo: dados.metodo,
      valor: dados.valor,
      status: dados.status || "APROVADO"
    }
  });

  return {
    mensagem: "Pagamento mock criado com sucesso",
    pagamento
  };
};