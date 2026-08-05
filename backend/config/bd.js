/* backend/config/bd.js */

const mongoose = require('mongoose');

// StrictQuery Configuration / Configurar strictQuery
mongoose.set('strictQuery', false);

// MongoDB Connection URI from environment variables / URI de conexión a MongoDB desde variables de entorno
const mongoURI = process.env.MONGO_URI;

// Check if MONGO_URI is defined / Verificar si MONGO_URI está definida
if (!mongoURI) {
  console.error('❌ CRITICAL ERROR: MONGO_URI environment variable is not defined / ERROR CRÍTICO: La variable de entorno MONGO_URI no está definida.');
  process.exit(1);
}

// Function to connect to MongoDB / Función para conectar a MongoDB
const connectDb = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB / Conectado exitosamente a MongoDB');
  } catch (err) {
    console.error('❌ Error connecting to MongoDB / Error al conectar a MongoDB:', err);
    process.exit(1); // Terminate process on error / Termina el proceso en caso de error
  }
};

module.exports = connectDb;