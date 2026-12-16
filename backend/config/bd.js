
/* backend/config/bd.js */

const mongoose = require("mongoose");

mongoose.set("strictQuery", false);

const connectDb = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error("Falta configurar la variable MONGO_URI.");
  }

  await mongoose.connect(mongoURI);
  console.log("Conexión a MongoDB establecida.");
};

module.exports = connectDb;
