const { getDB } = require('../config/database');
const { ObjectId } = require('mongodb');

class EnrollmentRepository {
  constructor() {
    this.collectionName = 'enrollments';
  }

  async getCollection() {
    const db = getDB();
    return db.collection(this.collectionName);
  }

  async findAll() {
    try {
      const collection = await this.getCollection();
      return await collection.find({}).toArray();
    } catch (error) {
      throw new Error(`Error al obtener inscripciones: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const collection = await this.getCollection();
      return await collection.findOne({ _id: new ObjectId(id) });
    } catch (error) {
      throw new Error(`Error al obtener inscripción por ID: ${error.message}`);
    }
  }

  async findByUserId(userId) {
    try {
      const collection = await this.getCollection();
      return await collection.find({ userId: userId }).toArray();
    } catch (error) {
      throw new Error(`Error al obtener inscripciones por usuario: ${error.message}`);
    }
  }

  async findByCourseId(courseId) {
    try {
      const collection = await this.getCollection();
      return await collection.find({ courseId: courseId }).toArray();
    } catch (error) {
      throw new Error(`Error al obtener inscripciones por curso: ${error.message}`);
    }
  }

  async findByUserAndCourse(userId, courseId) {
    try {
      const collection = await this.getCollection();
      return await collection.findOne({ userId: userId, courseId: courseId });
    } catch (error) {
      throw new Error(`Error al obtener inscripción: ${error.message}`);
    }
  }

  async create(enrollmentData) {
    try {
      const collection = await this.getCollection();
      const result = await collection.insertOne(enrollmentData);
      return await this.findById(result.insertedId);
    } catch (error) {
      throw new Error(`Error al crear inscripción: ${error.message}`);
    }
  }

  async update(id, enrollmentData) {
    try {
      const collection = await this.getCollection();
      const result = await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: enrollmentData }
      );
      if (result.matchedCount === 0) {
        return null;
      }
      return await this.findById(id);
    } catch (error) {
      throw new Error(`Error al actualizar inscripción: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const collection = await this.getCollection();
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      return result.deletedCount > 0;
    } catch (error) {
      throw new Error(`Error al eliminar inscripción: ${error.message}`);
    }
  }
}

module.exports = new EnrollmentRepository();

