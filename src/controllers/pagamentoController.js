const pagamentoService = require("../services/pagamentoService");

exports.listar = async (req, res) => {
  try {
    const pagamentos = await pagamentoService.listar();

    return res.status(200).json(pagamentos);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao listar pagamentos",
      detalhes: error.message,
    });
  }
};

exports.criar = async (req, res) => {
  try {
    const { pedidoId, status, metodo } = req.body;

    if (!pedidoId || !status || !metodo) {
      return res.status(400).json({
        erro: "Todos os campos são obrigatórios",
      });
    }

    const resultado = await pagamentoService.criar(req.body);

    return res.status(201).json(resultado);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao processar pagamento",
      detalhes: error.message,
    });
  }
};