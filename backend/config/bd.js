
//backend/config/bd.js
//BASE DATA CONECTION/CONEXION A BASE DE DATOS

const mongoose = require('mongoose');
// StrictQuery Configuration/Configurar strictQuery
mongoose.set('strictQuery', false); // O false, dependiendo de tu preferencia
//MongoDb URL/URL de conexión a tu base de datos MongoDB
const mongoURI = 'mongodb://localhost:27017/PORTFOLIO';
//Mongoose Connection/ Función para conectar a MongoDB
const connectDb = async () => {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Conectado a MongoDB');
  } catch (err) {
    console.error('Error al conectar a MongoDB:', err);
    process.exit(1); //In case of error the process is terminated/ Termina el proceso en caso de error
  }
};
module.exports = connectDb;
