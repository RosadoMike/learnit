const { getDB } = require('../config/database');
const { ObjectId } = require('mongodb');

class CourseRepository {
  constructor() {
    this.collectionName = 'courses';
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
      throw new Error(`Error al obtener cursos: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const collection = await this.getCollection();
      return await collection.findOne({ _id: new ObjectId(id) });
    } catch (error) {
      throw new Error(`Error al obtener curso por ID: ${error.message}`);
    }
  }

  async create(courseData) {
    try {
      const collection = await this.getCollection();
      const result = await collection.insertOne(courseData);
      return await this.findById(result.insertedId);
    } catch (error) {
      throw new Error(`Error al crear curso: ${error.message}`);
    }
  }

  async update(id, courseData) {
    try {
      const collection = await this.getCollection();
      const result = await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: courseData }
      );
      if (result.matchedCount === 0) {
        return null;
      }
      return await this.findById(id);
    } catch (error) {
      throw new Error(`Error al actualizar curso: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const collection = await this.getCollection();
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      return result.deletedCount > 0;
    } catch (error) {
      throw new Error(`Error al eliminar curso: ${error.message}`);
    }
  }
}

module.exports = new CourseRepository();

