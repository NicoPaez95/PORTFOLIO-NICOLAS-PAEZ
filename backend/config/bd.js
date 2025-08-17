/*
//BASE DATA CONECTION/CONEXION A BASE DE DATOS
//PORTFOLIO-NICOLAS-PAEZ/backend/config/bd.js
const mongoose = require('mongoose');
// StrictQuery Configuration/Configurar strictQuery
mongoose.set('strictQuery', true); // O false, dependiendo de tu preferencia
//MongoDb URL/URL de conexión a tu base de datos MongoDB
//const mongoURI = 'mongodb://localhost:27017/PORTFOLIO';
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
module.exports = connectDb;*/

// PORTFOLIO-NICOLAS-PAEZ/backend/config/bd.js
// PORTFOLIO-NICOLAS-PAEZ/backend/config/bd.js
const mongoose = require('mongoose');

mongoose.set('strictQuery', true);

const mongoURI = process.env.MONGO_URI || 'mongodb://root:example@localhost:27017/PORTFOLIO?authSource=admin';

// Configuración de reconexión
const connectDb = async (retries = 5, delay = 5000) => {
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(mongoURI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('✅ Conectado a MongoDB');
      return;
    } catch (err) {
      console.error(`❌ Error al conectar a MongoDB (intento ${i + 1} de ${retries}):`, err.message);
      if (i < retries - 1) {
        console.log(`⏳ Reintentando en ${delay / 1000} segundos...`);
        await new Promise(res => setTimeout(res, delay));
      } else {
        console.error('💥 No se pudo conectar a MongoDB después de varios intentos.');
        process.exit(1);
      }
    }
  }
};

module.exports = connectDb;


