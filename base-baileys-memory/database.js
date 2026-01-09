const mysql = require('mysql2/promise');

const dbConfig = {
    host: '18.225.9.222',
    port: 3306,
    user: 'cenlab_remoto',
    password: 'TuContrasenaSegura123',
    database: 'db_general'
};

const pool = mysql.createPool(dbConfig);

async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Conexión a MySQL establecida correctamente');
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Error al conectar a MySQL:', error);
        return false;
    }
}

async function query(sql, params) {
    try {
        const [results] = await pool.execute(sql, params);
        return results;
    } catch (error) {
        console.error('Error en la consulta SQL:', error);
        throw error;
    }
}

module.exports = {
    query,
    testConnection,
    pool
};