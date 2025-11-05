const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/EnrollmentController');

// Rutas CRUD
router.get('/', enrollmentController.getAllEnrollments);
router.post('/', enrollmentController.createEnrollment);

// Rutas adicionales (deben ir antes de /:id para evitar conflictos)
router.get('/user/:userId', enrollmentController.getEnrollmentsByUserId);
router.get('/course/:courseId', enrollmentController.getEnrollmentsByCourseId);

// Rutas con parámetro dinámico
router.get('/:id', enrollmentController.getEnrollmentById);
router.put('/:id', enrollmentController.updateEnrollment);
router.delete('/:id', enrollmentController.deleteEnrollment);

module.exports = router;
