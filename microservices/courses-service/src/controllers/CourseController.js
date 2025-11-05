const courseRepository = require('../repositories/CourseRepository');

class CourseController {
  async getAllCourses(req, res) {
    try {
      const courses = await courseRepository.findAll();
      res.json({
        success: true,
        data: courses,
        count: courses.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener cursos',
        error: error.message
      });
    }
  }

  async getCourseById(req, res) {
    try {
      const { id } = req.params;
      const course = await courseRepository.findById(id);
      
      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Curso no encontrado'
        });
      }

      res.json({
        success: true,
        data: course
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener curso',
        error: error.message
      });
    }
  }

  async createCourse(req, res) {
    try {
      const { name, description, instructor, status = 'active', duration, price } = req.body;

      // Validación
      if (!name || !description) {
        return res.status(400).json({
          success: false,
          message: 'Faltan campos requeridos: name, description'
        });
      }

      const courseData = {
        name,
        description,
        instructor: instructor || 'Sin instructor asignado',
        status,
        duration: duration || 0,
        price: price || 0,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const course = await courseRepository.create(courseData);

      res.status(201).json({
        success: true,
        message: 'Curso creado exitosamente',
        data: course
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear curso',
        error: error.message
      });
    }
  }

  async updateCourse(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;
      updateData.updatedAt = new Date();

      const course = await courseRepository.update(id, updateData);

      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Curso no encontrado'
        });
      }

      res.json({
        success: true,
        message: 'Curso actualizado exitosamente',
        data: course
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al actualizar curso',
        error: error.message
      });
    }
  }

  async deleteCourse(req, res) {
    try {
      const { id } = req.params;
      const deleted = await courseRepository.delete(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Curso no encontrado'
        });
      }

      res.json({
        success: true,
        message: 'Curso eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al eliminar curso',
        error: error.message
      });
    }
  }
}

module.exports = new CourseController();

