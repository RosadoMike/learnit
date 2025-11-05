require('dotenv').config();
const { connectDB } = require('./config/database');
const courseRepository = require('./repositories/CourseRepository');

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

async function seedCourses() {
  try {
    console.log('🌱 Conectando a la base de datos...');
    await connectDB();
    
    console.log('📚 Insertando cursos de ejemplo...');
    for (const course of sampleCourses) {
      await courseRepository.create(course);
      console.log(`✅ Curso creado: ${course.name}`);
    }
    
    console.log('🎉 ¡Datos de ejemplo insertados exitosamente!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al insertar datos:', error);
    process.exit(1);
  }
}

seedCourses();

