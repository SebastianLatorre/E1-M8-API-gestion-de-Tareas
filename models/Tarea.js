const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Definimos el modelo de Tarea según los requerimientos
const Tarea = sequelize.define('Tarea', {
  // El ID se genera automáticamente por Sequelize si no lo definimos
  titulo: {
    type: DataTypes.STRING,
    allowNull: false // El título no puede ser nulo
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true // La descripción es opcional
  },
  completada: {
    type: DataTypes.BOOLEAN,
    defaultValue: false // Por defecto, las tareas empiezan sin completar
  }
}, {
  // Opciones adicionales si fueran necesarias
  timestamps: true // Para tener createdAt y updatedAt automáticamente
});

module.exports = Tarea;
