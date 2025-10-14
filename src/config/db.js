
const sql = require("mssql");


const config = {
    user: 'sa', // usuario
    password: '123456789', // senha do banco
    server: 'localhost', 
    database: 'LojaDB', // nome do banco de dados
    options: {
        encrypt: true,
        trustServerCertificate: true, 
    },
};

//para conectar ao banco de dados
async function getConnection() {
    try {
        const pool = await sql.connect(config);
        return pool; // retorna a conexão
    } catch (error) {
        console.error('Erro na conexão do SQL Server:', error); // exibe erro caso falhe
    }
}


module.exports = { sql, getConnection };
