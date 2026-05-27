const listarCardapioPorUnidade = async (req, res) => {
  try {
    const { unidadeId } = req.params;

    const cardapios = {
      1: [
        {
          id: 1,
          nome: "Baião de Dois",
          preco: 29.9,
          disponivel: true,
        },
        {
          id: 2,
          nome: "Carne de Sol",
          preco: 39.9,
          disponivel: true,
        },
      ],

      2: [
        {
          id: 3,
          nome: "Escondidinho Nordestino",
          preco: 34.9,
          disponivel: true,
        },
      ],
    };

    const cardapio = cardapios[unidadeId];

    if (!cardapio) {
      return res.status(404).json({
        erro: "Cardápio não encontrado para esta unidade",
      });
    }

    return res.status(200).json({
      unidadeId: Number(unidadeId),
      cardapio,
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao consultar cardápio",
      detalhes: error.message,
    });
  }
};

module.exports = {
  listarCardapioPorUnidade,
};