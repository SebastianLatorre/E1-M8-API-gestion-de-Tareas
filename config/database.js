const { Sequelize } = require('sequelize');
require('dotenv').config();

// Creamos la instancia de Sequelize para conectarnos a Supabase
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false, // Para que la consola no se llene de logs de SQL
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false // Necesario para conexiones seguras con Supabase
      }
    }
  }
);

// Probamos la conexión para asegurarnos de que todo esté bien
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('¡Conexión a la base de datos establecida con éxito! 🚀');
  } catch (error) {
    console.error('No se pudo conectar a la base de datos: ❌', error);
  }
};

testConnection();

module.exports = sequelize;
