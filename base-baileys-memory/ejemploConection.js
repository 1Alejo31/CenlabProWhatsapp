const { testConnection } = require('./database');

console.log("🔍 Iniciando prueba de diagnóstico de base de datos...");
console.log("Intentando conectar a 18.225.9.222:3306 con usuario 'root'...");

testConnection().then(exito => {
    if (exito) {
        console.log("✅ ¡Conexión EXITOSA! El problema está resuelto.");
    } else {
        console.log("❌ La prueba falló. Revisa el error detallado arriba.");
    }
    process.exit(0);
});