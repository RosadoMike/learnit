require('dotenv').config();
const { MongoClient } = require('mongodb');

async function checkUsers() {
  try {
    const client = new MongoClient('mongodb://localhost:27017/learnit_users');
    await client.connect();
    const db = client.db();
    const users = await db.collection('users').find({}).toArray();
    
    console.log('=== USUARIOS EN MONGODB ===');
    console.log(`Total usuarios: ${users.length}\n`);
    
    if (users.length === 0) {
      console.log('❌ No hay usuarios registrados en la base de datos');
    } else {
      users.forEach((u, i) => {
        console.log(`${i+1}. ${u.name || 'Sin nombre'}`);
        console.log(`   Email: ${u.email}`);
        console.log(`   ID: ${u._id}`);
        console.log(`   Password hash: ${u.password ? u.password.substring(0, 30) + '...' : 'NO TIENE'}`);
        console.log(`   Role: ${u.role || 'N/A'}`);
        console.log('');
      });
    }
    
    await client.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkUsers();

