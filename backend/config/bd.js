
//conexion-a la BD

const mongoose = require('mongoose');

// Configurar strictQuery
mongoose.set('strictQuery', true); // O false, dependiendo de tu preferencia

// URL de conexión a tu base de datos MongoDB
const mongoURI = 'mongodb://localhost:27017/PORTFOLIO';

// Función para conectar a MongoDB
const connectDb = async () => {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Conectado a MongoDB');
  } catch (err) {
    console.error('Error al conectar a MongoDB:', err);
    process.exit(1); // Termina el proceso en caso de error
  }
};

module.exports = connectDb;
