# Documentación de la API - LearnIT

## Microservicios

### Users Service (Puerto 3001)

#### Endpoints

- `GET /api/users` - Obtener todos los usuarios
- `GET /api/users/:id` - Obtener usuario por ID
- `POST /api/users` - Crear nuevo usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario
- `POST /api/users/auth/login` - Iniciar sesión

#### Ejemplo de Crear Usuario
```json
POST /api/users
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123",
  "role": "student"
}
```

### Courses Service (Puerto 3002)

#### Endpoints

- `GET /api/courses` - Obtener todos los cursos
- `GET /api/courses/:id` - Obtener curso por ID
- `POST /api/courses` - Crear nuevo curso
- `PUT /api/courses/:id` - Actualizar curso
- `DELETE /api/courses/:id` - Eliminar curso

#### Ejemplo de Crear Curso
```json
POST /api/courses
{
  "name": "Introducción a Node.js",
  "description": "Curso completo de Node.js",
  "instructor": "Prof. García",
  "status": "active",
  "duration": 40,
  "price": 99.99
}
```

### Enrollments Service (Puerto 3003)

#### Endpoints

- `GET /api/enrollments` - Obtener todas las inscripciones
- `GET /api/enrollments/:id` - Obtener inscripción por ID
- `POST /api/enrollments` - Crear nueva inscripción
- `PUT /api/enrollments/:id` - Actualizar inscripción
- `DELETE /api/enrollments/:id` - Eliminar inscripción
- `GET /api/enrollments/user/:userId` - Obtener inscripciones por usuario
- `GET /api/enrollments/course/:courseId` - Obtener inscripciones por curso

#### Ejemplo de Crear Inscripción
```json
POST /api/enrollments
{
  "userId": "507f1f77bcf86cd799439011",
  "courseId": "507f1f77bcf86cd799439012",
  "status": "enrolled"
}
```

## Respuestas

Todas las respuestas siguen el formato:

```json
{
  "success": true,
  "data": { ... },
  "message": "Operación exitosa"
}
```

En caso de error:

```json
{
  "success": false,
  "message": "Mensaje de error",
  "error": "Detalles del error"
}
```

