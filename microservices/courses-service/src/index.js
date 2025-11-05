require('dotenv').config();
const express = require('express');
const cors = require('cors');
const courseRoutes = require('./routes/courseRoutes');
const { connectDB } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/courses', courseRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'courses-service' });
});

// Función para verificar y crear cursos de ejemplo si no existen
async function seedCoursesIfEmpty() {
  try {
    const courseRepository = require('./repositories/CourseRepository');
    const courses = await courseRepository.findAll();
    
    if (courses.length === 0) {
      console.log('📚 No hay cursos en la base de datos. Creando cursos de ejemplo...');
      
      const sampleCourses = [
        {
          name: 'Introducción a Node.js',
          description: 'Aprende los fundamentos de Node.js, incluyendo módulos, Express, y desarrollo de APIs REST. Este curso te enseñará desde cero cómo construir aplicaciones backend escalables.',
          instructor: 'Prof. Carlos García',
          status: 'active',
          duration: 40,
          price: 99.99,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'React Avanzado',
          description: 'Domina React con hooks, context API, y mejores prácticas. Aprende a construir aplicaciones modernas y optimizadas con React 18.',
          instructor: 'Prof. Ana Martínez',
          status: 'active',
          duration: 50,
          price: 129.99,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'MongoDB y Bases de Datos NoSQL',
          description: 'Aprende a trabajar con MongoDB, diseño de esquemas, agregaciones y consultas avanzadas. Perfecto para desarrolladores que quieren dominar bases de datos documentales.',
          instructor: 'Prof. Luis Rodríguez',
          status: 'active',
          duration: 35,
          price: 89.99,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'Arquitectura de Microservicios',
          description: 'Diseña y construye sistemas distribuidos con microservicios. Aprende sobre comunicación entre servicios, API Gateway, y patrones de diseño.',
          instructor: 'Prof. María López',
          status: 'active',
          duration: 60,
          price: 149.99,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'JavaScript Moderno (ES6+)',
          description: 'Domina las características modernas de JavaScript: async/await, destructuring, spread operator, arrow functions y más.',
          instructor: 'Prof. Juan Pérez',
          status: 'active',
          duration: 30,
          price: 79.99,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'Docker y Contenedores',
          description: 'Aprende a usar Docker para containerizar aplicaciones, crear imágenes personalizadas y orquestar contenedores con Docker Compose.',
          instructor: 'Prof. Sofía Hernández',
          status: 'active',
          duration: 25,
          price: 69.99,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      for (const course of sampleCourses) {
        await courseRepository.create(course);
        console.log(`✅ Curso creado: ${course.name}`);
      }
      
      console.log('🎉 Cursos de ejemplo creados exitosamente!');
    } else {
      console.log(`✅ Base de datos lista con ${courses.length} cursos existentes`);
    }
  } catch (error) {
    console.error('⚠️ Error al verificar/cargar cursos de ejemplo:', error.message);
    // No detenemos el servidor si falla el seed
  }
}

// Iniciar servidor
async function startServer() {
  try {
    await connectDB();
    
    // Verificar y crear cursos de ejemplo si no existen
    await seedCoursesIfEmpty();
    
    app.listen(PORT, () => {
      console.log(`🚀 Courses Service corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();

