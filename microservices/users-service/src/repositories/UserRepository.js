const { getDB } = require('../config/database');
const { ObjectId } = require('mongodb');

class UserRepository {
  constructor() {
    this.collectionName = 'users';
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
      throw new Error(`Error al obtener usuarios: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const collection = await this.getCollection();
      return await collection.findOne({ _id: new ObjectId(id) });
    } catch (error) {
      throw new Error(`Error al obtener usuario por ID: ${error.message}`);
    }
  }

  async findByEmail(email) {
    try {
      const collection = await this.getCollection();
      return await collection.findOne({ email: email });
    } catch (error) {
      throw new Error(`Error al obtener usuario por email: ${error.message}`);
    }
  }

  async create(userData) {
    try {
      const collection = await this.getCollection();
      const result = await collection.insertOne(userData);
      return await this.findById(result.insertedId);
    } catch (error) {
      throw new Error(`Error al crear usuario: ${error.message}`);
    }
  }

  async update(id, userData) {
    try {
      const collection = await this.getCollection();
      const result = await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: userData }
      );
      if (result.matchedCount === 0) {
        return null;
      }
      return await this.findById(id);
    } catch (error) {
      throw new Error(`Error al actualizar usuario: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const collection = await this.getCollection();
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      return result.deletedCount > 0;
    } catch (error) {
      throw new Error(`Error al eliminar usuario: ${error.message}`);
    }
  }
}

module.exports = new UserRepository();

