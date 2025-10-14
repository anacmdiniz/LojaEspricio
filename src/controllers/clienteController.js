// Importa o modelo de cliente
const { clienteModel } = require("../models/clienteModel");

const clienteController = {

    // ---------------------------
    // Lista todos os clientes
    // GET /clientes
    // ---------------------------
    listarClientes: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarTodos(); // busca os clientes
            res.status(200).json(clientes); // retorna os clientes com status 200
        } catch (error) {
            console.error('Erro ao listar clientes', error);
            res.status(500).json({ message: 'Erro ao buscar clientes' }); // Erro interno
        }
    },

    // ---------------------------
    // Cadastra um novo cliente
    // POST /clientes
    // ---------------------------
    criarCliente: async (req, res) => {
        try {
            const { nomeCliente, cpfCliente } = req.body; // Dados enviados na requisição

            // verifica se os campos obrigatórios foram preenchidos
            if (nomeCliente == undefined || cpfCliente == undefined) {
                return res.status(400).json({ erro: 'Campos obrigatórios não preenchidos!' });
            }

            // verifica se já existe um cliente com o CPF informado
            const clientes = await clienteModel.buscarPorCpf(cpfCliente);
            if (clientes.length > 0) {
                return res.status(409).json({ erro: 'CPF já cadastrado!' });
            }

            // cadastra o novo cliente
            await clienteModel.criarCliente(nomeCliente, cpfCliente);
            res.status(201).json({ message: 'Cliente cadastrado com sucesso' });

        } catch (error) {
            console.error('Erro ao cadastrar cliente', error);
            res.status(500).json({ erro: 'Erro no servidor ao cadastrar cliente!' });
        }
    }
}

// exporta o controller para ser usado nas rotas
module.exports = { clienteController };
