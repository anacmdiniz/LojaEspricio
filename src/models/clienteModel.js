const { sql, getConnection } = require("../config/db");

const clienteModel = {

    // função para buscar todos os clientes
    buscarTodos: async () => {
        try {
            const pool = await getConnection();
            let sql = 'SELECT * FROM CLIENTES';
            const result = await pool.request().query(sql); // executa a query
            return result.recordset; // retorna os resultados
        } catch (error) {
            console.error('Error ao buscar clientes:', error); 
            throw error; // lança erro para o controller tratar
        }
    },

    // função para buscar um cliente pelo CPF
    buscarPorCpf: async (cpfCliente) => {
        try {
            const pool = await getConnection();
            let querySQL = "SELECT * FROM clientes WHERE cpfCliente = @cpfCliente"; // query SQL com filtro por cpf
            const result = await pool.request()
                .input('cpfCliente', sql.Char(14), cpfCliente) // passa o CPF como parâmetro
                .query(querySQL);
            return result.recordset; // retorna os resultados
        } catch (error) {
            console.error('Error ao buscar o CPF do cliente', error); // Erro no console
            throw error; // lança erro para o controller tratar
        }
    },
}
    module.exports = { clienteModel }
