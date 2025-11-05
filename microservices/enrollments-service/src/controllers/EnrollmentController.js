const enrollmentRepository = require('../repositories/EnrollmentRepository');
const externalService = require('../services/ExternalService');

class EnrollmentController {
  async getAllEnrollments(req, res) {
    try {
      const enrollments = await enrollmentRepository.findAll();
      res.json({
        success: true,
        data: enrollments,
        count: enrollments.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener inscripciones',
        error: error.message
      });
    }
  }

  async getEnrollmentById(req, res) {
    try {
      const { id } = req.params;
      const enrollment = await enrollmentRepository.findById(id);
      
      if (!enrollment) {
        return res.status(404).json({
          success: false,
          message: 'Inscripción no encontrada'
        });
      }

      // Enriquecer con datos de usuario y curso
      const userData = await externalService.getUser(enrollment.userId);
      const courseData = await externalService.getCourse(enrollment.courseId);

      res.json({
        success: true,
        data: {
          ...enrollment,
          user: userData?.data || null,
          course: courseData?.data || null
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener inscripción',
        error: error.message
      });
    }
  }

  async getEnrollmentsByUserId(req, res) {
    try {
      const { userId } = req.params;
      const enrollments = await enrollmentRepository.findByUserId(userId);
      
      // Enriquecer con datos de cursos
      const enrichedEnrollments = await Promise.all(
        enrollments.map(async (enrollment) => {
          const courseData = await externalService.getCourse(enrollment.courseId);
          return {
            ...enrollment,
            course: courseData?.data || null
          };
        })
      );

      res.json({
        success: true,
        data: enrichedEnrollments,
        count: enrichedEnrollments.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener inscripciones del usuario',
        error: error.message
      });
    }
  }

  async getEnrollmentsByCourseId(req, res) {
    try {
      const { courseId } = req.params;
      const enrollments = await enrollmentRepository.findByCourseId(courseId);
      
      // Enriquecer con datos de usuarios
      const enrichedEnrollments = await Promise.all(
        enrollments.map(async (enrollment) => {
          const userData = await externalService.getUser(enrollment.userId);
          return {
            ...enrollment,
            user: userData?.data || null
          };
        })
      );

      res.json({
        success: true,
        data: enrichedEnrollments,
        count: enrichedEnrollments.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener inscripciones del curso',
        error: error.message
      });
    }
  }

  async createEnrollment(req, res) {
    try {
      const { userId, courseId, status = 'enrolled' } = req.body;

      // Validación
      if (!userId || !courseId) {
        return res.status(400).json({
          success: false,
          message: 'Faltan campos requeridos: userId, courseId'
        });
      }

      // Verificar que el usuario existe
      const userData = await externalService.getUser(userId);
      if (!userData || !userData.success) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado'
        });
      }

      // Verificar que el curso existe
      const courseData = await externalService.getCourse(courseId);
      if (!courseData || !courseData.success) {
        return res.status(404).json({
          success: false,
          message: 'Curso no encontrado'
        });
      }

      // Verificar si ya está inscrito
      const existingEnrollment = await enrollmentRepository.findByUserAndCourse(userId, courseId);
      if (existingEnrollment) {
        return res.status(400).json({
          success: false,
          message: 'El usuario ya está inscrito en este curso'
        });
      }

      const enrollmentData = {
        userId,
        courseId,
        status,
        progress: 0,
        enrolledAt: new Date(),
        updatedAt: new Date()
      };

      const enrollment = await enrollmentRepository.create(enrollmentData);

      res.status(201).json({
        success: true,
        message: 'Inscripción creada exitosamente',
        data: enrollment
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear inscripción',
        error: error.message
      });
    }
  }

  async updateEnrollment(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;
      updateData.updatedAt = new Date();

      const enrollment = await enrollmentRepository.update(id, updateData);

      if (!enrollment) {
        return res.status(404).json({
          success: false,
          message: 'Inscripción no encontrada'
        });
      }

      res.json({
        success: true,
        message: 'Inscripción actualizada exitosamente',
        data: enrollment
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al actualizar inscripción',
        error: error.message
      });
    }
  }

  async deleteEnrollment(req, res) {
    try {
      const { id } = req.params;
      const deleted = await enrollmentRepository.delete(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Inscripción no encontrada'
        });
      }

      res.json({
        success: true,
        message: 'Inscripción eliminada exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al eliminar inscripción',
        error: error.message
      });
    }
  }
}

module.exports = new EnrollmentController();

