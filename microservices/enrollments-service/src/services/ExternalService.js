const axios = require('axios');

class ExternalService {
  constructor() {
    this.usersServiceUrl = process.env.USERS_SERVICE_URL || 'http://localhost:3001';
    this.coursesServiceUrl = process.env.COURSES_SERVICE_URL || 'http://localhost:3002';
  }

  async getUser(userId) {
    try {
      const response = await axios.get(`${this.usersServiceUrl}/api/users/${userId}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      if (error.response && error.response.status === 404) {
        return {
          success: false,
          message: 'Usuario no encontrado'
        };
      }
      throw error;
    }
  }

  async getCourse(courseId) {
    try {
      const response = await axios.get(`${this.coursesServiceUrl}/api/courses/${courseId}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      if (error.response && error.response.status === 404) {
        return {
          success: false,
          message: 'Curso no encontrado'
        };
      }
      throw error;
    }
  }
}

module.exports = new ExternalService();

