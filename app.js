const express = require('express');
const sequelize = require('./config/database');
const Tarea = require('./models/Tarea');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para entender cuerpos de solicitud en formato JSON
app.use(express.json());

// Sincronizar la base de datos al arrancar
sequelize.sync({ force: false }) // false para no borrar datos existentes
  .then(() => {
    console.log('Tablas sincronizadas correctamente en la base de datos ✅');
  })
  .catch((err) => {
    console.error('Error al sincronizar las tablas: ❌', err);
  });

// --- RUTAS CRUD PARA TAREAS ---

// 1. Obtener todas las tareas
app.get('/tareas', async (req, res) => {
  try {
    const tareas = await Tarea.findAll();
    // Enviamos el array de tareas como JSON, por defecto status 200
    res.json(tareas);
  } catch (error) {
    console.error('Error al obtener las tareas:', error);
    res.status(500).json({ error: 'Hubo un problema al buscar las tareas' });
  }
});

// 2. Obtener una tarea por su ID
app.get('/tareas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const tarea = await Tarea.findByPk(id);
    
    // Si no encontramos la tarea, avisamos con un 404
    if (!tarea) {
      return res.status(404).json({ message: 'La tarea solicitada no existe 🕵️‍♂️' });
    }
    
    res.json(tarea);
  } catch (error) {
    console.error('Error al obtener la tarea por ID:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// 3. Crear una nueva tarea
app.post('/tareas', async (req, res) => {
  try {
    // Tomamos los datos del cuerpo de la petición
    const { titulo, descripcion } = req.body;
    
    // Validamos al menos que venga el título
    if (!titulo) {
      return res.status(400).json({ error: 'El título es obligatorio para crear una tarea' });
    }

    const nuevaTarea = await Tarea.create({ titulo, descripcion });
    
    // Respondemos con código 201 de creación exitosa
    res.status(201).json(nuevaTarea);
  } catch (error) {
    console.error('Error al crear la tarea:', error);
    res.status(500).json({ error: 'No se pudo crear la tarea, intenta de nuevo' });
  }
});

// 4. Actualizar una tarea existente
app.put('/tareas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, completada } = req.body;
    
    // El método update nos dice cuántas filas se vieron afectadas
    const [filasActualizadas] = await Tarea.update(
      { titulo, descripcion, completada },
      { where: { id } }
    );
    
    // Si no se actualizó nada, es que el ID no existía
    if (filasActualizadas === 0) {
      return res.status(404).json({ message: 'No se pudo actualizar, tarea no encontrada' });
    }
    
    res.json({ message: '¡Tarea actualizada correctamente! ✅' });
  } catch (error) {
    console.error('Error al actualizar la tarea:', error);
    res.status(500).json({ error: 'Error al intentar actualizar la tarea' });
  }
});

// 5. Eliminar una tarea
app.delete('/tareas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const filasBorradas = await Tarea.destroy({ where: { id } });
    
    // Si no se borró nada, devolvemos un 404
    if (filasBorradas === 0) {
      return res.status(404).json({ message: 'No se encontró la tarea para eliminar' });
    }
    
    // 204 indica que se hizo bien pero no devolvemos contenido extra
    res.status(204).send();
  } catch (error) {
    console.error('Error al eliminar la tarea:', error);
    res.status(500).json({ error: 'No se pudo completar la eliminación' });
  }
});

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo con éxito en http://localhost:${PORT} 🚀`);
});
