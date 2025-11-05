const { MongoClient } = require('mongodb');

let db = null;

async function connectDB() {
  try {
    const client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    db = client.db();
    console.log('✅ Conectado a MongoDB - Enrollments Service');
    return db;
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    throw error;
  }
}

function getDB() {
  if (!db) {
    throw new Error('Database no está conectada');
  }
  return db;
}

module.exports = { connectDB, getDB };

