const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient({
  datasourceUrl: "file:./dev.db",
});

const cadastrarUsuario = async (req, res) => {
  try {
    const { nome, email, telefone, senha, perfil } = req.body;

    if (!nome || !email || !telefone || !senha || !perfil) {
      return res.status(400).json({
        erro: "Todos os campos são obrigatórios",
      });
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        telefone,
        senha: senhaCriptografada,
        perfil,
      },
    });

    return res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso",
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        telefone: usuario.telefone,
        perfil: usuario.perfil,
      },
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao cadastrar usuário",
      detalhes: error.message,
    });
  }
};

const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        perfil: true,
      },
    });

    return res.status(200).json(usuarios);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao listar usuários",
      detalhes: error.message,
    });
  }
};

const deletarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.usuario.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      mensagem: "Usuário deletado com sucesso",
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao deletar usuário",
      detalhes: error.message,
    });
  }
};

const loginUsuario = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        erro: "Email e senha são obrigatórios",
      });
    }

    const usuario = await prisma.usuario.findUnique({
      where: {
        email,
      },
    });

    if (!usuario) {
      return res.status(401).json({
        erro: "Email ou senha inválidos",
      });
    }

    const senhaCorreta = await bcrypt.compare(
      senha,
      usuario.senha
    );

    if (!senhaCorreta) {
      return res.status(401).json({
        erro: "Email ou senha inválidos",
      });
    }

    const token = jwt.sign(
  {
    id: usuario.id,
    perfil: usuario.perfil,
  },
  "segredojwt",
  {
    expiresIn: "1d",
  }
);

   return res.status(200).json({
    mensagem: "Login realizado com sucesso",
    token,
    usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        telefone: usuario.telefone,
        perfil: usuario.perfil,
      },
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao realizar login",
      detalhes: error.message,
    });
  }
};

module.exports = {
  cadastrarUsuario,
  listarUsuarios,
  deletarUsuario,
  loginUsuario,
};
