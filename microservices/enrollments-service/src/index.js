require('dotenv').config();
const express = require('express');
const cors = require('cors');
const enrollmentRoutes = require('./routes/enrollmentRoutes');
const { connectDB } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/enrollments', enrollmentRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'enrollments-service' });
});

// Iniciar servidor
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Enrollments Service corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();

