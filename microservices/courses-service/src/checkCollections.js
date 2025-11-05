require('dotenv').config();
const { MongoClient } = require('mongodb');

async function checkCollections() {
  console.log('🔍 Verificando colecciones en MongoDB...\n');

  // Base de datos de cursos
  try {
    const coursesClient = new MongoClient('mongodb://localhost:27017/learnit_courses');
    await coursesClient.connect();
    const coursesDb = coursesClient.db();
    const coursesCollection = coursesDb.collection('courses');
    const courses = await coursesCollection.find({}).toArray();
    console.log('📚 DATABASE: learnit_courses');
    console.log('   Colección: courses');
    console.log(`   Total cursos: ${courses.length}`);
    if (courses.length > 0) {
      courses.forEach((c, i) => {
        console.log(`   ${i+1}. ${c.name} (ID: ${c._id})`);
      });
    }
    await coursesClient.close();
    console.log('');
  } catch (error) {
    console.error('❌ Error en learnit_courses:', error.message);
  }

  // Base de datos de usuarios
  try {
    const usersClient = new MongoClient('mongodb://localhost:27017/learnit_users');
    await usersClient.connect();
    const usersDb = usersClient.db();
    const usersCollection = usersDb.collection('users');
    const users = await usersCollection.find({}).toArray();
    console.log('👥 DATABASE: learnit_users');
    console.log('   Colección: users');
    console.log(`   Total usuarios: ${users.length}`);
    if (users.length > 0) {
      users.forEach((u, i) => {
        console.log(`   ${i+1}. ${u.name} (${u.email}) - ID: ${u._id}`);
      });
    }
    await usersClient.close();
    console.log('');
  } catch (error) {
    console.error('❌ Error en learnit_users:', error.message);
  }

  // Base de datos de inscripciones
  try {
    const enrollmentsClient = new MongoClient('mongodb://localhost:27017/learnit_enrollments');
    await enrollmentsClient.connect();
    const enrollmentsDb = enrollmentsClient.db();
    const enrollmentsCollection = enrollmentsDb.collection('enrollments');
    const enrollments = await enrollmentsCollection.find({}).toArray();
    console.log('📝 DATABASE: learnit_enrollments');
    console.log('   Colección: enrollments');
    console.log(`   Total inscripciones: ${enrollments.length}`);
    if (enrollments.length > 0) {
      enrollments.forEach((e, i) => {
        console.log(`   ${i+1}. Usuario: ${e.userId}, Curso: ${e.courseId}, Progreso: ${e.progress}%`);
      });
    }
    await enrollmentsClient.close();
  } catch (error) {
    console.error('❌ Error en learnit_enrollments:', error.message);
  }
}

checkCollections();

